document.addEventListener('DOMContentLoaded', () => {
    // -------------------------------------------------------------
    // THEME TOGGLE FUNCTIONALITY
    // -------------------------------------------------------------
    const themeToggle = document.getElementById('themeToggle');
    const htmlElement = document.documentElement;
    const themeIcon = themeToggle.querySelector('i');
    
    // Check for saved theme preference or default to dark
    const savedTheme = localStorage.getItem('cv-theme') || 'dark';
    htmlElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
    
    themeToggle.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('cv-theme', newTheme);
        updateThemeIcon(newTheme);
        
        // Add a micro-animation click effect
        themeToggle.style.transform = 'scale(0.9) rotate(15deg)';
        setTimeout(() => {
            themeToggle.style.transform = 'none';
        }, 150);
    });
    
    function updateThemeIcon(theme) {
        if (theme === 'dark') {
            themeIcon.className = 'fa-solid fa-sun';
            themeToggle.title = 'Switch to Light Theme';
        } else {
            themeIcon.className = 'fa-solid fa-moon';
            themeToggle.title = 'Switch to Dark Theme';
        }
    }
    
    // -------------------------------------------------------------
    // PRINT TO PDF FUNCTIONALITY
    // -------------------------------------------------------------
    const printBtn = document.getElementById('printBtn');
    
    printBtn.addEventListener('click', () => {
        const element = document.getElementById('cvContainer');
        if (!element) return;
        
        const originalText = printBtn.innerHTML;
        printBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Generating...';
        printBtn.disabled = true;
        
        // Save current theme
        const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
        
        // Temporarily force light theme and pdf mode for styling
        document.documentElement.setAttribute('data-theme', 'light');
        document.body.classList.add('pdf-mode');
        
        // Wait for DOM to repaint without transitions
        setTimeout(() => {
            const opt = {
                margin:       [0.3, 0.3, 0.3, 0.3],
                filename:     'Hassan_Atia_CV.pdf',
                image:        { type: 'jpeg', quality: 0.98 },
                html2canvas:  { 
                    scale: 2, 
                    useCORS: true, 
                    letterRendering: true,
                    scrollX: 0,
                    scrollY: 0
                },
                jsPDF:        { unit: 'in', format: 'a4', orientation: 'portrait' }
            };
            
            html2pdf().set(opt).from(element).save().then(() => {
                // Restore original theme and class
                document.documentElement.setAttribute('data-theme', currentTheme);
                document.body.classList.remove('pdf-mode');
                
                // Restore button state
                printBtn.innerHTML = originalText;
                printBtn.disabled = false;
                
                showToast('PDF downloaded successfully!');
            }).catch(err => {
                console.error('PDF Generation Error:', err);
                // Fallback to native print if html2pdf fails
                window.print();
                
                // Restore
                document.documentElement.setAttribute('data-theme', currentTheme);
                document.body.classList.remove('pdf-mode');
                printBtn.innerHTML = originalText;
                printBtn.disabled = false;
            });
        }, 300);
    });

    // -------------------------------------------------------------
    // COPY TO CLIPBOARD FUNCTIONALITY
    // -------------------------------------------------------------
    window.copyText = function(text, element) {
        // Create a temporary textarea to hold the text
        const tempTextArea = document.createElement('textarea');
        tempTextArea.value = text;
        document.body.appendChild(tempTextArea);
        tempTextArea.select();
        
        try {
            document.execCommand('copy');
            showToast(`Copied "${text}" to clipboard!`);
            
            // Subtle click animation on the contact item card
            element.style.transform = 'scale(0.97)';
            setTimeout(() => {
                element.style.transform = 'none';
            }, 100);
            
        } catch (err) {
            console.error('Failed to copy text: ', err);
            showToast('Failed to copy text. Please copy manually.');
        }
        
        document.body.removeChild(tempTextArea);
    };
    
    // -------------------------------------------------------------
    // TOAST NOTIFICATION UTILITY
    // -------------------------------------------------------------
    const toast = document.getElementById('toast');
    let toastTimeout;
    
    function showToast(message) {
        // Clear existing timeout if toast is active
        if (toastTimeout) {
            clearTimeout(toastTimeout);
        }
        
        toast.textContent = message;
        toast.classList.add('show');
        
        toastTimeout = setTimeout(() => {
            toast.classList.remove('show');
        }, 2500);
    }
});
