// News Page Specific JavaScript

// News Manager Class
class NewsManager {
    constructor() {
        this.newsData = [];
        this.currentFilter = 'all';
        this.init();
    }
    
    init() {
        this.loadMockNewsData();
        this.setupEventListeners();
        this.displayNews();
    }
    
    loadMockNewsData() {
        this.newsData = [
            {
                id: 1,
                source: 'india-gov',
                title: 'New Digital India Initiatives Launched',
                summary: 'Government announces new digital initiatives to improve citizen services and digital infrastructure across the country.',
                date: new Date('2024-01-15'),
                tags: ['Digital India', 'Technology', 'Citizen Services'],
                link: 'https://www.india.gov.in'
            },
            {
                id: 2,
                source: 'mygov',
                title: 'Income Tax Filing Deadline Extended',
                summary: 'CBDT extends the deadline for income tax filing for the financial year 2023-24 to provide relief to taxpayers.',
                date: new Date('2024-01-12'),
                tags: ['Income Tax', 'Finance', 'Deadline'],
                link: 'https://www.mygov.in'
            },
            {
                id: 3,
                source: 'pib',
                title: 'Aadhar Update Process Simplified',
                summary: 'UIDAI introduces simplified process for Aadhar updates with reduced documentation requirements.',
                date: new Date('2024-01-10'),
                tags: ['Aadhar', 'UIDAI', 'Documentation'],
                link: 'https://pib.gov.in'
            },
            {
                id: 4,
                source: 'india-gov',
                title: 'New Passport Seva Kendra Inaugurated',
                summary: 'Minister inaugurates new Passport Seva Kendra in Mumbai to reduce waiting times for passport services.',
                date: new Date('2024-01-08'),
                tags: ['Passport', 'Services', 'Mumbai'],
                link: 'https://www.india.gov.in'
            },
            {
                id: 5,
                source: 'mygov',
                title: 'Property Tax Payment Online Portal',
                summary: 'New online portal launched for property tax payments with digital receipt generation and tracking.',
                date: new Date('2024-01-05'),
                tags: ['Property Tax', 'Online Payment', 'Portal'],
                link: 'https://www.mygov.in'
            },
            {
                id: 6,
                source: 'pib',
                title: 'RTI Application Process Digitalized',
                summary: 'Central Information Commission launches fully digitalized RTI application process for faster response.',
                date: new Date('2024-01-03'),
                tags: ['RTI', 'Digital', 'Transparency'],
                link: 'https://pib.gov.in'
            }
        ];
    }
    
    setupEventListeners() {
        // Filter buttons
        const filterButtons = document.querySelectorAll('.filter-btn');
        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                const source = button.dataset.source;
                this.setActiveFilter(source);
                this.displayNews();
            });
        });
        
        // Refresh button
        const refreshButton = document.getElementById('refresh-news');
        if (refreshButton) {
            refreshButton.addEventListener('click', () => {
                this.refreshNews();
            });
        }
    }
    
    setActiveFilter(source) {
        this.currentFilter = source;
        
        // Update active button
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-source="${source}"]`).classList.add('active');
    }
    
    displayNews() {
        const newsGrid = document.getElementById('news-grid');
        if (!newsGrid) return;
        
        // Filter news based on current filter
        const filteredNews = this.currentFilter === 'all' 
            ? this.newsData 
            : this.newsData.filter(item => item.source === this.currentFilter);
        
        // Sort by date (newest first)
        filteredNews.sort((a, b) => b.date - a.date);
        
        // Clear existing content
        newsGrid.innerHTML = '';
        
        // Display news items
        filteredNews.forEach(item => {
            const newsItem = this.createNewsItem(item);
            newsGrid.appendChild(newsItem);
        });
    }
    
    createNewsItem(item) {
        const newsItem = document.createElement('div');
        newsItem.className = 'news-item';
        
        const sourceName = this.getSourceName(item.source);
        const formattedDate = this.formatDate(item.date);
        
        newsItem.innerHTML = `
            <div class="news-item-header">
                <span class="news-source">${sourceName}</span>
                <span class="news-date">${formattedDate}</span>
            </div>
            <h4 class="news-title">${item.title}</h4>
            <p class="news-summary">${item.summary}</p>
            <div class="news-tags">
                ${item.tags.map(tag => `<span class="news-tag">${tag}</span>`).join('')}
            </div>
            <div class="news-actions">
                <a href="${item.link}" target="_blank" class="news-link">Read More</a>
                <button class="btn btn-outline" onclick="newsManager.shareNews(${item.id})">
                    <i class="fas fa-share"></i> Share
                </button>
            </div>
        `;
        
        return newsItem;
    }
    
    getSourceName(source) {
        const sourceNames = {
            'india-gov': 'India.gov.in',
            'mygov': 'MyGov.in',
            'pib': 'Press Information Bureau'
        };
        return sourceNames[source] || source;
    }
    
    formatDate(date) {
        return date.toLocaleDateString('en-IN', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    }
    
    refreshNews() {
        const loadingSpinner = document.getElementById('loading-spinner');
        const newsGrid = document.getElementById('news-grid');
        
        // Show loading spinner
        if (loadingSpinner) {
            loadingSpinner.style.display = 'block';
        }
        if (newsGrid) {
            newsGrid.style.opacity = '0.5';
        }
        
        // Simulate API call
        setTimeout(() => {
            // Add new mock data
            this.addNewMockData();
            
            // Hide loading spinner
            if (loadingSpinner) {
                loadingSpinner.style.display = 'none';
            }
            if (newsGrid) {
                newsGrid.style.opacity = '1';
            }
            
            // Refresh display
            this.displayNews();
            
            // Show success message
            showMessage('News updated successfully!', 'success');
        }, 2000);
    }
    
    addNewMockData() {
        const newItem = {
            id: Date.now(),
            source: ['india-gov', 'mygov', 'pib'][Math.floor(Math.random() * 3)],
            title: 'Latest Government Update',
            summary: 'New government policy announcement affecting citizen services and digital governance.',
            date: new Date(),
            tags: ['Policy', 'Update', 'Government'],
            link: 'https://www.india.gov.in'
        };
        
        this.newsData.unshift(newItem);
    }
    
    shareNews(newsId) {
        const newsItem = this.newsData.find(item => item.id === newsId);
        if (!newsItem) return;
        
        const shareData = {
            title: newsItem.title,
            text: newsItem.summary,
            url: newsItem.link
        };
        
        if (navigator.share) {
            navigator.share(shareData).catch(err => {
                console.log('Error sharing:', err);
                this.copyToClipboard(shareData);
            });
        } else {
            this.copyToClipboard(shareData);
        }
    }
    
    copyToClipboard(shareData) {
        const text = `${shareData.title}\n\n${shareData.text}\n\nRead more: ${shareData.url}`;
        
        if (navigator.clipboard) {
            navigator.clipboard.writeText(text).then(() => {
                showMessage('News copied to clipboard!', 'success');
            }).catch(err => {
                console.log('Error copying to clipboard:', err);
                showMessage('Unable to copy to clipboard', 'error');
            });
        } else {
            // Fallback for older browsers
            const textArea = document.createElement('textarea');
            textArea.value = text;
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand('copy');
            document.body.removeChild(textArea);
            showMessage('News copied to clipboard!', 'success');
        }
    }
}

// Initialize news manager
let newsManager;

document.addEventListener('DOMContentLoaded', () => {
    newsManager = new NewsManager();
});
