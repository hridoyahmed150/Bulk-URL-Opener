document.addEventListener('DOMContentLoaded', function() {
    const urlTextarea = document.getElementById('urlTextarea');
    const openButton = document.getElementById('openButton');
    const formatButton = document.getElementById('formatButton');
    const urlCount = document.getElementById('urlCount');

    // Function to preprocess text: extract only URLs, remove all other text
    function preprocessText(text) {
        if (!text.trim()) {
            return '';
        }

        const urls = [];
        
        // First, add newlines before https:// and www. when they appear in the middle of text
        let processed = text
            // Add newline before https:// when preceded by non-whitespace characters
            .replace(/(\S+)\s*(https:\/\/)/g, '$1\n$2')
            // Add newline before www. when preceded by non-whitespace characters  
            .replace(/(\S+)\s*(www\.)/g, '$1\n$2')
            // Add newline before http:// when preceded by non-whitespace characters
            .replace(/(\S+)\s*(http:\/\/)/g, '$1\n$2');

        // Split by lines and words to find URLs
        const lines = processed.split('\n');
        
        lines.forEach(line => {
            // Split each line by spaces to check each word
            const words = line.trim().split(/\s+/);
            
            words.forEach(word => {
                word = word.trim();
                if (!word) return;
                
                // Check if word looks like a URL
                if (isLikelyUrl(word)) {
                    // Use the cleaned version of the URL
                    const cleanedUrl = cleanUrl(word);
                    if (cleanedUrl.length > 0) {
                        urls.push(cleanedUrl);
                    }
                }
            });
        });

        // Remove duplicates and return
        const uniqueUrls = [...new Set(urls)];
        return uniqueUrls.join('\n');
    }
    
    // Function to clean and validate URL
    function cleanUrl(str) {
        // First, separate the URL from trailing punctuation that's clearly not part of URL
        // We need to be careful to preserve query params (?param=value) and fragments (#section)
        
        // Remove trailing punctuation that's clearly not part of a URL
        // But preserve ? and # and = and & which are valid URL characters
        str = str.replace(/[.,;:"')}\]]+$/, '');
        
        // Handle special cases like !/  but preserve valid URL endings
        // Remove trailing slashes followed by punctuation that shouldn't be there
        str = str.replace(/\/[!@$%^&*()+=\[\]{}|;:'",.<>]+$/, '');
        
        // Remove multiple trailing slashes only if they're at the very end
        // and not part of a valid URL structure
        if (!str.match(/[?#]/) && str.endsWith('///')) {
            str = str.replace(/\/+$/, '');
        } else if (str.endsWith('//') && !str.match(/https?:\/\/.*\/\/$/)) {
            str = str.replace(/\/+$/, '');
        }
        
        return str;
    }
    
    // Function to check if a string looks like a URL
    function isLikelyUrl(str) {
        const originalStr = str;
        
        // Clean the URL first
        str = cleanUrl(str);
        
        // Skip if string is too short after cleaning
        if (str.length < 4) {
            return false;
        }
        
        // Check for URLs with protocol
        if (/^https?:\/\//i.test(str)) {
            // Make sure it has a valid domain after protocol
            const domainPart = str.replace(/^https?:\/\//i, '').split(/[?#]/)[0]; // Get part before query/fragment
            if (domainPart.length > 0 && /^[a-zA-Z0-9][a-zA-Z0-9.-\/]*/.test(domainPart)) {
                return true;
            }
        }
        
        // Check for www. domains
        if (/^www\./i.test(str)) {
            const domainPart = str.replace(/^www\./i, '').split(/[?#]/)[0]; // Get part before query/fragment
            if (domainPart.includes('.') && /^[a-zA-Z0-9][a-zA-Z0-9.-\/]*/.test(domainPart)) {
                return true;
            }
        }
        
        // Check for domain-like patterns (contains dot and looks like domain)
        const domainOnly = str.split(/[?#]/)[0]; // Get part before query/fragment for validation
        if (/^[a-zA-Z0-9][a-zA-Z0-9-]*[a-zA-Z0-9]*\.[a-zA-Z]{2,}/.test(domainOnly)) {
            // Make sure it doesn't contain spaces and has proper domain structure
            if (!domainOnly.includes(' ') && domainOnly.split('.').length >= 2) {
                const parts = domainOnly.split('.');
                const lastPart = parts[parts.length - 1];
                // Check if last part looks like a valid TLD (allow for paths after TLD)
                if (/^[a-zA-Z]{2,}/.test(lastPart)) {
                    return true;
                }
            }
        }
        
        return false;
    }

    // Function to extract and validate URLs from text
    function extractUrls(text) {
        if (!text.trim()) {
            return [];
        }

        // Preprocess the text first
        const processedText = preprocessText(text);
        
        // Split by lines and clean up
        const lines = processedText.split('\n').map(line => line.trim()).filter(line => line.length > 0);
        const urls = [];

        lines.forEach(line => {
            // Try to extract URLs from each line
            const urlRegex = /https?:\/\/[^\s]+/gi;
            const foundUrls = line.match(urlRegex);
            
            if (foundUrls) {
                urls.push(...foundUrls);
            } else if (line.includes('.') && !line.includes(' ')) {
                // Assume it's a domain without protocol
                const url = line.startsWith('http') ? line : 'https://' + line;
                urls.push(url);
            }
        });

        // Remove duplicates and validate
        const uniqueUrls = [...new Set(urls)];
        return uniqueUrls.filter(url => {
            try {
                new URL(url);
                return true;
            } catch {
                return false;
            }
        });
    }

    // Function to update URL count and button state
    function updateUrlCount() {
        const text = urlTextarea.value;
        const urls = extractUrls(text);
        const count = urls.length;
        
        if (count === 0) {
            urlCount.textContent = 'No valid URLs detected';
            openButton.disabled = true;
            openButton.textContent = 'Open All URLs';
        } else {
            urlCount.textContent = `${count} URL${count === 1 ? '' : 's'} detected`;
            openButton.disabled = false;
            openButton.textContent = `Open ${count} URL${count === 1 ? '' : 's'}`;
        }
    }

    // Function to open all URLs
    function openAllUrls() {
        const text = urlTextarea.value;
        const urls = extractUrls(text);
        
        if (urls.length === 0) {
            return;
        }

        // Disable button temporarily to prevent double-clicks
        openButton.disabled = true;
        openButton.textContent = 'Opening...';

        // Open each URL in a new tab
        let openedCount = 0;
        urls.forEach((url, index) => {
            // Add a small delay between opening tabs to prevent browser from blocking
            setTimeout(() => {
                chrome.tabs.create({ url: url, active: false }, (tab) => {
                    openedCount++;
                    if (openedCount === urls.length) {
                        // All tabs opened successfully
                        openButton.textContent = '✓ Opened!';
                        setTimeout(() => {
                            // Clear textarea and reset button
                            urlTextarea.value = '';
                            updateUrlCount();
                        }, 1500);
                    }
                });
            }, index * 100); // 100ms delay between each tab
        });
    }

    // Function to format textarea content
    function formatTextarea() {
        const currentValue = urlTextarea.value;
        const processedValue = preprocessText(currentValue);
        
        if (currentValue !== processedValue) {
            // Store cursor position
            const cursorPosition = urlTextarea.selectionStart;
            
            // Update the textarea
            urlTextarea.value = processedValue;
            
            // Try to restore cursor position (approximate)
            const newCursorPos = Math.min(cursorPosition, processedValue.length);
            urlTextarea.setSelectionRange(newCursorPos, newCursorPos);
        }
        
        updateUrlCount();
    }

    // Event listeners
    urlTextarea.addEventListener('input', updateUrlCount);
    urlTextarea.addEventListener('paste', () => {
        // Format and update count after paste event is processed
        setTimeout(() => {
            formatTextarea();
        }, 10);
    });
    
    // Add a "Clean & Format" button functionality when user stops typing
    let formatTimeout;
    urlTextarea.addEventListener('input', () => {
        clearTimeout(formatTimeout);
        formatTimeout = setTimeout(() => {
            formatTextarea();
        }, 1000); // Format 1 second after user stops typing
    });
    
    openButton.addEventListener('click', openAllUrls);
    formatButton.addEventListener('click', () => {
        formatTextarea();
        // Show visual feedback
        const originalText = formatButton.textContent;
        formatButton.textContent = '✓ Formatted!';
        setTimeout(() => {
            formatButton.textContent = originalText;
        }, 1000);
    });

    // Handle keyboard shortcuts
    urlTextarea.addEventListener('keydown', function(e) {
        // Ctrl+Enter or Cmd+Enter to open URLs
        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
            e.preventDefault();
            if (!openButton.disabled) {
                openAllUrls();
            }
        }
    });

    // Initial update
    updateUrlCount();

    // Focus on textarea when popup opens
    urlTextarea.focus();
});