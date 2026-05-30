// Skirf Web Application Script

// Premium Preloaded Mock Posts Data
const defaultPosts = [
    {
        id: "post-1",
        title: "The Aesthetics of Modern Web Design",
        author: "Aria Thorne",
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80",
        category: "Design",
        readTime: 4,
        coverImage: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&auto=format&fit=crop&q=80",
        tags: ["aesthetics", "ui-ux", "glassmorphism", "webdev"],
        excerpt: "Explore how color harmony, modern typography, and glassmorphism elements create unforgettable user interfaces in the modern web era.",
        content: `<p>Web design is no longer just about presenting information; it is about creating an emotional experience. The interface is the bridge between a human mind and digital systems. Modern design philosophies focus highly on spatial depth, fluid motions, and aesthetic harmony.</p>
        <h3>The Power of HSL Colors</h3>
        <p>Using fixed hex values often limits responsive color design. HSL (Hue, Saturation, Lightness) color systems allow us to write unified styles where dark and light versions are easily mapped by tweaking lightness. This dynamic approach makes theme transitions seamless and preserves color consistency.</p>
        <h3>Glassmorphism: Depth and Detail</h3>
        <p>Frosted glass panels, translucent borders, and rich backdrop-filter values give interfaces a layered, physical feel. This visual hierarchy guides the eye naturally to high-importance actions, boosting conversion, engagement, and making the application feel premium and responsive.</p>`,
        timestamp: Date.now() - 3600000 * 3, // 3 hours ago
        likes: 42,
        likedByUser: false,
        comments: [
            { id: "c1", author: "Devon Miller", text: "This article perfectly sums up why I love modern glassmorphic designs. Great writeup!", timestamp: Date.now() - 3600000 * 2 },
            { id: "c2", author: "Kira Wu", text: "Agreed, HSL color variables completely changed my workflow. Super sleek.", timestamp: Date.now() - 3600000 }
        ],
        views: 189
    },
    {
        id: "post-2",
        title: "Architecting Microservices: Go vs. Rust",
        author: "Marcus Vance",
        avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80",
        category: "Engineering",
        readTime: 7,
        coverImage: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop&q=80",
        tags: ["go", "rust", "microservices", "backend"],
        excerpt: "An in-depth look at language paradigms, memory efficiency, and speed when designing large-scale distributed systems.",
        content: `<p>When architecting microservices, choosing the right backend language is critical. For years, Java and Go dominated. However, Rust has emerged as a powerhouse, introducing complete memory safety without garbage collection overhead.</p>
        <h3>Go: Simplicity and Rapid Development</h3>
        <p>Go is famous for its clean concurrency primitives (goroutines and channels). Developing microservices in Go is exceptionally fast. Its compilation time is rapid, and code readability across large engineering teams remains top-tier.</p>
        <h3>Rust: Maximum Performance and Safety</h3>
        <p>Rust provides raw speed comparable to C/C++. By checking ownership and lifetimes at compile-time, it guarantees memory-safety and eliminates concurrency data races. This makes it perfect for computational tasks and low-latency API layers.</p>`,
        timestamp: Date.now() - 3600000 * 18, // 18 hours ago
        likes: 85,
        likedByUser: false,
        comments: [
            { id: "c3", author: "Elena Rostova", text: "Excellent comparison. Go for quick APIs, Rust for the performance-critical pipelines.", timestamp: Date.now() - 3600000 * 10 }
        ],
        views: 342
    },
    {
        id: "post-3",
        title: "Creating the Ultimate Minimalist Workspace",
        author: "Clara Croft",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&auto=format&fit=crop&q=80",
        category: "Lifestyle",
        readTime: 5,
        coverImage: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80",
        tags: ["minimalism", "workspace", "productivity", "focus"],
        excerpt: "Simple alterations to your desktop layout, cable management, and ambient lighting can drastically improve daily focus and output.",
        content: `<p>Our external environments directly mirror and influence our internal mental clarity. A cluttered desk naturally results in a cluttered mind. Creating a clean, minimalist workspace is a fast way to amplify productivity and reduce work-related fatigue.</p>
        <h3>Clean Cable Routing</h3>
        <p>Hiding wires under your desk surface using under-desk trays transforms an entire workspace instantly. Visible wires create subconscious stress points that block deep-focus creative flows.</p>
        <h3>Natural Light & Materials</h3>
        <p>Incorporate solid walnut or oak desk surfaces, warm lighting, and a small amount of greenery. Natural materials lower heart rate and reduce eye fatigue, giving you a beautiful sanctuary to create your best work.</p>`,
        timestamp: Date.now() - 3600000 * 48, // 2 days ago
        likes: 124,
        likedByUser: false,
        comments: [
            { id: "c4", author: "Jared H.", text: "This convinced me to buy a under-desk cable management kit right now. Visual peace is so underrated.", timestamp: Date.now() - 3600000 * 20 }
        ],
        views: 450
    }
];

// Initialize Application State
class SkirfState {
    constructor() {
        this.posts = JSON.parse(localStorage.getItem("skirf_posts_state")) || defaultPosts;
        this.bookmarks = JSON.parse(localStorage.getItem("skirf_bookmarks_state")) || ["post-1"];
        this.theme = localStorage.getItem("skirf_theme_state") || "dark";
        
        // Search & Filter conditions
        this.currentCategory = "All";
        this.searchQuery = "";
        this.sortBy = "latest";
        this.activePostId = null;
        
        // Save back state to ensure initial storage sync
        this.syncStorage();
    }

    syncStorage() {
        localStorage.setItem("skirf_posts_state", JSON.stringify(this.posts));
        localStorage.setItem("skirf_bookmarks_state", JSON.stringify(this.bookmarks));
        localStorage.setItem("skirf_theme_state", this.theme);
    }

    addPost(post) {
        this.posts.unshift(post);
        this.syncStorage();
    }

    toggleLike(postId) {
        const post = this.posts.find(p => p.id === postId);
        if (post) {
            post.likedByUser = !post.likedByUser;
            post.likes = post.likedByUser ? post.likes + 1 : post.likes - 1;
            this.syncStorage();
        }
        return post;
    }

    incrementViews(postId) {
        const post = this.posts.find(p => p.id === postId);
        if (post) {
            post.views += 1;
            this.syncStorage();
        }
    }

    toggleBookmark(postId) {
        const index = this.bookmarks.indexOf(postId);
        if (index > -1) {
            this.bookmarks.splice(index, 1);
        } else {
            this.bookmarks.push(postId);
        }
        this.syncStorage();
        return this.bookmarks.includes(postId);
    }

    addComment(postId, author, text) {
        const post = this.posts.find(p => p.id === postId);
        if (post) {
            const comment = {
                id: `c-${Date.now()}`,
                author: author,
                text: text,
                timestamp: Date.now()
            };
            post.comments.push(comment);
            this.syncStorage();
            return comment;
        }
        return null;
    }

    getFilteredPosts() {
        let results = [...this.posts];

        // Apply Category Filter
        if (this.currentCategory !== "All") {
            results = results.filter(p => p.category === this.currentCategory);
        }

        // Apply Search Filter
        if (this.searchQuery.trim() !== "") {
            const query = this.searchQuery.toLowerCase();
            results = results.filter(p => 
                p.title.toLowerCase().includes(query) || 
                p.excerpt.toLowerCase().includes(query) || 
                p.tags.some(t => t.toLowerCase().includes(query)) ||
                p.author.toLowerCase().includes(query)
            );
        }

        // Apply Sorting
        if (this.sortBy === "latest") {
            results.sort((a, b) => b.timestamp - a.timestamp);
        } else if (this.sortBy === "popular") {
            results.sort((a, b) => b.likes - a.likes);
        } else if (this.sortBy === "views") {
            results.sort((a, b) => b.views - a.views);
        }

        return results;
    }

    getTrendingPosts() {
        return [...this.posts].sort((a, b) => b.views - a.views).slice(0, 3);
    }

    getCategoryStats() {
        const stats = { "All": this.posts.length };
        this.posts.forEach(p => {
            stats[p.category] = (stats[p.category] || 0) + 1;
        });
        return stats;
    }
}

const appState = new SkirfState();

// UI Elements mapping
const dom = {
    postsGrid: document.getElementById("posts-grid"),
    categoryList: document.getElementById("category-list"),
    bookmarksList: document.getElementById("bookmarks-list"),
    trendingList: document.getElementById("trending-list"),
    sortSelect: document.getElementById("sort-select"),
    searchInput: document.getElementById("search-input"),
    themeToggle: document.getElementById("theme-toggle"),
    btnCreatePost: document.getElementById("btn-create-post"),
    createPostOverlay: document.getElementById("create-post-overlay"),
    closeCreateModal: document.getElementById("close-create-modal"),
    btnCancelCreate: document.getElementById("btn-cancel-create"),
    createPostForm: document.getElementById("create-post-form"),
    tagsInputWrapper: document.getElementById("tags-input-wrapper"),
    tagsInputField: document.getElementById("tags-input-field"),
    
    // Details Modal elements
    detailOverlay: document.getElementById("detail-overlay"),
    closeDetailModal: document.getElementById("close-detail-modal"),
    detailBannerImg: document.getElementById("detail-banner-img"),
    detailCategory: document.getElementById("detail-category"),
    detailTitle: document.getElementById("detail-title"),
    detailAvatar: document.getElementById("detail-avatar"),
    detailAuthor: document.getElementById("detail-author"),
    detailDateRead: document.getElementById("detail-date-read"),
    detailLikeBtn: document.getElementById("detail-like-btn"),
    detailLikeCount: document.getElementById("detail-like-count"),
    detailShareBtn: document.getElementById("detail-share-btn"),
    detailBodyText: document.getElementById("detail-body-text"),
    detailTagsWrapper: document.getElementById("detail-tags-wrapper"),
    detailCommentCount: document.getElementById("detail-comment-count"),
    commentForm: document.getElementById("comment-form"),
    commentAuthorInput: document.getElementById("comment-author"),
    commentTextInput: document.getElementById("comment-text"),
    commentsList: document.getElementById("comments-list"),
    
    // Share Modal Elements
    shareOverlay: document.getElementById("share-overlay"),
    closeShareModal: document.getElementById("close-share-modal"),
    shareLinkUrl: document.getElementById("share-link-url"),
    shareCopyBtn: document.getElementById("share-copy-btn"),
    shareTwitter: document.getElementById("share-twitter"),
    shareLinkedin: document.getElementById("share-linkedin"),
    shareFacebook: document.getElementById("share-facebook"),
    shareEmail: document.getElementById("share-email"),
    
    // Global Elements
    toastContainer: document.getElementById("toast-container"),
    feedTitle: document.getElementById("feed-title"),
    logo: document.getElementById("header-logo")
};

// State trackers for Creation Tags
let creationTags = [];

// Initialize Theme
function initTheme() {
    document.documentElement.setAttribute("data-theme", appState.theme);
    const sunIcon = document.querySelector(".theme-icon-light");
    const moonIcon = document.querySelector(".theme-icon-dark");
    if (appState.theme === "dark") {
        sunIcon.style.display = "block";
        moonIcon.style.display = "none";
    } else {
        sunIcon.style.display = "none";
        moonIcon.style.display = "block";
    }
}

// Global Helper: Time formatter
function timeAgo(timestamp) {
    const seconds = Math.floor((Date.now() - timestamp) / 1000);
    let interval = Math.floor(seconds / 31536000);
    if (interval >= 1) return interval === 1 ? "1 year ago" : `${interval} years ago`;
    interval = Math.floor(seconds / 2592000);
    if (interval >= 1) return interval === 1 ? "1 month ago" : `${interval} months ago`;
    interval = Math.floor(seconds / 86400);
    if (interval >= 1) return interval === 1 ? "1 day ago" : `${interval} days ago`;
    interval = Math.floor(seconds / 3600);
    if (interval >= 1) return interval === 1 ? "1 hour ago" : `${interval} hours ago`;
    interval = Math.floor(seconds / 60);
    if (interval >= 1) return interval === 1 ? "1 minute ago" : `${interval} minutes ago`;
    return "just now";
}

// Show Toast Alerts
function showToast(message) {
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.innerHTML = `
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="color: var(--accent-primary)">
            <circle cx="12" cy="12" r="10"></circle>
            <path d="m9 12 2 2 4-4"></path>
        </svg>
        ${message}
    `;
    dom.toastContainer.appendChild(toast);
    setTimeout(() => {
        toast.remove();
    }, 3000);
}

// Render Left Sidebar Categories
function renderCategories() {
    const stats = appState.getCategoryStats();
    dom.categoryList.innerHTML = "";
    
    Object.keys(stats).forEach(cat => {
        const li = document.createElement("li");
        li.className = `category-item ${appState.currentCategory === cat ? "active" : ""}`;
        li.innerHTML = `
            <button data-cat="${cat}">
                ${cat}
                <span class="count">${stats[cat]}</span>
            </button>
        `;
        dom.categoryList.appendChild(li);
    });

    // Add category click events
    dom.categoryList.querySelectorAll("button").forEach(btn => {
        btn.addEventListener("click", (e) => {
            appState.currentCategory = e.currentTarget.getAttribute("data-cat");
            dom.feedTitle.innerText = appState.currentCategory === "All" ? "All Stories" : `${appState.currentCategory} Stories`;
            renderFeed();
            renderCategories();
        });
    });
}

// Render Side Bookmarks list
function renderBookmarks() {
    dom.bookmarksList.innerHTML = "";
    const favPosts = appState.posts.filter(p => appState.bookmarks.includes(p.id));
    
    if (favPosts.length === 0) {
        dom.bookmarksList.innerHTML = `<p style="font-size: 12px; color: var(--text-muted);">No bookmarked articles yet.</p>`;
        return;
    }

    favPosts.forEach(post => {
        const item = document.createElement("div");
        item.style.cssText = "display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; cursor:pointer;";
        item.innerHTML = `
            <div style="flex-grow:1; margin-right:12px;">
                <span style="font-size:11px; font-weight:700; color:var(--accent-primary); text-transform:uppercase;">${post.category}</span>
                <h4 style="font-size:13px; font-weight:600; line-height:1.2; color:var(--text-primary); margin-top:2px;">${post.title}</h4>
            </div>
            <button class="remove-bookmark" data-id="${post.id}" style="color:var(--text-muted); font-size:16px;">&times;</button>
        `;
        
        // Open post detail on click (except when clicking remove button)
        item.addEventListener("click", (e) => {
            if (!e.target.classList.contains("remove-bookmark")) {
                openPostDetail(post.id);
            }
        });

        const removeBtn = item.querySelector(".remove-bookmark");
        removeBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            appState.toggleBookmark(post.id);
            renderBookmarks();
            renderFeed(); // Re-render feed to sync bookmark button states
            showToast("Bookmark removed");
        });

        dom.bookmarksList.appendChild(item);
    });
}

// Render Right Sidebar Trending posts
function renderTrending() {
    dom.trendingList.innerHTML = "";
    const trending = appState.getTrendingPosts();

    trending.forEach((post, index) => {
        const div = document.createElement("div");
        div.className = "trending-post";
        div.innerHTML = `
            <div class="trending-num">0${index + 1}</div>
            <div class="trending-details">
                <h4 class="trending-title">${post.title}</h4>
                <div class="trending-meta">${post.author} &bull; ${post.views} views</div>
            </div>
        `;
        div.addEventListener("click", () => openPostDetail(post.id));
        dom.trendingList.appendChild(div);
    });
}

// Render Core Feed grid
function renderFeed() {
    const posts = appState.getFilteredPosts();
    dom.postsGrid.innerHTML = "";

    if (posts.length === 0) {
        dom.postsGrid.innerHTML = `
            <div style="text-align: center; padding: 64px 24px; color: var(--text-secondary); background: var(--bg-card); border-radius: var(--border-radius-lg); border: 1px dashed var(--border-color)">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" style="margin-bottom: 16px; opacity: 0.5;">
                    <circle cx="12" cy="12" r="10"></circle>
                    <path d="M8 12h8"></path>
                </svg>
                <h3 style="font-family: var(--font-heading); margin-bottom: 8px;">No matching articles found</h3>
                <p style="font-size: 14px;">Try searching for other keywords or clear active category filters.</p>
            </div>
        `;
        return;
    }

    posts.forEach(post => {
        const isBookmarked = appState.bookmarks.includes(post.id);
        const card = document.createElement("article");
        card.className = "post-card";
        card.innerHTML = `
            <div class="post-card-banner">
                <span class="post-card-category">${post.category}</span>
                <img src="${post.coverImage}" alt="${post.title}" loading="lazy">
            </div>
            
            <div class="post-card-body">
                <div class="post-card-meta">
                    <span>${post.author}</span>
                    <span>&bull;</span>
                    <span>${timeAgo(post.timestamp)}</span>
                    <span>&bull;</span>
                    <span>${post.readTime} min read</span>
                </div>
                
                <h3 class="post-card-title">${post.title}</h3>
                <p class="post-card-excerpt">${post.excerpt}</p>
                
                <div class="post-card-footer">
                    <div class="author-info">
                        <img class="author-avatar" src="${post.avatar}" alt="${post.author}">
                        <span class="author-name">${post.author}</span>
                    </div>
                    
                    <div class="post-actions-row">
                        <button class="action-btn card-like-btn ${post.likedByUser ? 'active-like' : ''}" data-id="${post.id}">
                            <svg viewBox="0 0 24 24">
                                <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path>
                            </svg>
                            <span>${post.likes}</span>
                        </button>
                        
                        <button class="action-btn card-comment-btn" data-id="${post.id}">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                            </svg>
                            <span>${post.comments.length}</span>
                        </button>

                        <button class="action-btn card-bookmark-btn" data-id="${post.id}" style="${isBookmarked ? 'color: var(--accent-primary);' : ''}">
                            <svg viewBox="0 0 24 24" fill="${isBookmarked ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
                                <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"></path>
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        `;

        // Card navigation triggers detail view (except when clicking actions)
        card.addEventListener("click", (e) => {
            if (!e.target.closest(".action-btn")) {
                openPostDetail(post.id);
            }
        });

        // Event listener for Like within feed cards
        const likeBtn = card.querySelector(".card-like-btn");
        likeBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            const updated = appState.toggleLike(post.id);
            likeBtn.classList.toggle("active-like");
            likeBtn.querySelector("span").innerText = updated.likes;
            renderTrending(); // Re-render trending as score adjustments affect ranking
        });

        // Comment bubble button click
        const commentBtn = card.querySelector(".card-comment-btn");
        commentBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            openPostDetail(post.id);
            setTimeout(() => {
                document.getElementById("comment-text").focus();
            }, 300);
        });

        // Bookmark toggle within card
        const bookmarkBtn = card.querySelector(".card-bookmark-btn");
        bookmarkBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            const status = appState.toggleBookmark(post.id);
            showToast(status ? "Saved to Bookmarks" : "Removed from Bookmarks");
            renderBookmarks();
            renderFeed();
        });

        dom.postsGrid.appendChild(card);
    });
}

// Open Post Detailed overlay modal
function openPostDetail(postId) {
    appState.activePostId = postId;
    appState.incrementViews(postId);
    const post = appState.posts.find(p => p.id === postId);
    
    if (!post) return;

    // Load static elements into modal
    dom.detailBannerImg.src = post.coverImage;
    dom.detailCategory.innerText = post.category;
    dom.detailTitle.innerText = post.title;
    dom.detailAvatar.src = post.avatar;
    dom.detailAuthor.innerText = post.author;
    dom.detailDateRead.innerHTML = `${new Date(post.timestamp).toLocaleDateString(undefined, {month:'short', day:'numeric', year:'numeric'})} &bull; ${post.readTime} min read &bull; ${post.views} views`;
    
    // Dynamic content paragraphs mapping
    dom.detailBodyText.innerHTML = post.content;
    
    // Like button configurations inside modal
    dom.detailLikeCount.innerText = post.likes;
    if (post.likedByUser) {
        dom.detailLikeBtn.classList.add("active-like");
    } else {
        dom.detailLikeBtn.classList.remove("active-like");
    }

    // Dynamic tags injection
    dom.detailTagsWrapper.innerHTML = "";
    post.tags.forEach(tag => {
        const chip = document.createElement("span");
        chip.className = "detail-tag-chip";
        chip.innerText = `#${tag}`;
        dom.detailTagsWrapper.appendChild(chip);
    });

    // Render Comments Timeline
    renderCommentsList(post.comments);
    dom.detailCommentCount.innerText = post.comments.length;

    // Activate visual overlays
    dom.detailOverlay.classList.add("active");
    document.body.style.overflow = "hidden"; // block background scroll

    // Render secondary dynamic areas to sync background view counters
    renderTrending();
}

// Render dynamic list of comments inside detailed post overlay
function renderCommentsList(comments) {
    dom.commentsList.innerHTML = "";
    if (comments.length === 0) {
        dom.commentsList.innerHTML = `<p style="font-size: 13px; color: var(--text-muted); text-align: center; padding: 24px 0;">No comments yet. Start the intellectual discussion below!</p>`;
        return;
    }

    comments.forEach(comment => {
        const div = document.createElement("div");
        div.className = "comment-card";
        div.innerHTML = `
            <div class="comment-avatar">
                <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="padding: 6px; color: var(--text-muted);">
                    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path>
                    <circle cx="12" cy="7" r="4"></circle>
                </svg>
            </div>
            <div class="comment-details">
                <div class="comment-header">
                    <span class="comment-author">${comment.author}</span>
                    <span class="comment-time">${timeAgo(comment.timestamp)}</span>
                </div>
                <p class="comment-content">${comment.text}</p>
            </div>
        `;
        dom.commentsList.appendChild(div);
    });
}

// Close detailed modal
function closePostDetail() {
    dom.detailOverlay.classList.remove("active");
    document.body.style.overflow = "auto";
    appState.activePostId = null;
    renderFeed(); // sync feeds in background
}

// Opening sharing overlay
function openShareModal() {
    const post = appState.posts.find(p => p.id === appState.activePostId);
    if (!post) return;

    // Build absolute mock article url
    const mockUrl = `${window.location.origin}/stories/${post.id}`;
    dom.shareLinkUrl.innerText = mockUrl;

    // Open screen overlay
    dom.shareOverlay.classList.add("active");
}

// Manage creation modal tags
function renderCreationTags() {
    // Delete previous chips (except the actual field input)
    const chips = dom.tagsInputWrapper.querySelectorAll(".tag-chip");
    chips.forEach(c => c.remove());

    creationTags.forEach((tag, idx) => {
        const chip = document.createElement("div");
        chip.className = "tag-chip";
        chip.innerHTML = `
            <span>#${tag}</span>
            <button type="button" data-idx="${idx}">&times;</button>
        `;
        chip.querySelector("button").addEventListener("click", (e) => {
            creationTags.splice(parseInt(e.target.getAttribute("data-idx")), 1);
            renderCreationTags();
        });
        dom.tagsInputWrapper.insertBefore(chip, dom.tagsInputField);
    });
}

// Event Bindings setup
function setupEventListeners() {
    
    // Theme switch actions
    dom.themeToggle.addEventListener("click", () => {
        appState.theme = appState.theme === "dark" ? "light" : "dark";
        initTheme();
        appState.syncStorage();
    });

    // Create modal togglers
    dom.btnCreatePost.addEventListener("click", () => {
        creationTags = [];
        renderCreationTags();
        dom.createPostForm.reset();
        dom.createPostOverlay.classList.add("active");
    });
    
    const dismissCreateModal = () => {
        dom.createPostOverlay.classList.remove("active");
    };
    dom.closeCreateModal.addEventListener("click", dismissCreateModal);
    dom.btnCancelCreate.addEventListener("click", dismissCreateModal);

    // Detail modal dismissers
    dom.closeDetailModal.addEventListener("click", closePostDetail);
    dom.detailOverlay.addEventListener("click", (e) => {
        if (e.target === dom.detailOverlay) closePostDetail();
    });

    // Share modal actions
    dom.detailShareBtn.addEventListener("click", openShareModal);
    dom.closeShareModal.addEventListener("click", () => dom.shareOverlay.classList.remove("active"));
    dom.shareOverlay.addEventListener("click", (e) => {
        if (e.target === dom.shareOverlay) dom.shareOverlay.classList.remove("active");
    });

    // Clipboard copy mechanism inside share overlay
    dom.shareCopyBtn.addEventListener("click", () => {
        const textToCopy = dom.shareLinkUrl.innerText;
        navigator.clipboard.writeText(textToCopy).then(() => {
            showToast("Copied article link to clipboard");
            dom.shareOverlay.classList.remove("active");
        }).catch(err => {
            console.error("Clipboard write error: ", err);
        });
    });

    // Mock share button channels click
    [dom.shareTwitter, dom.shareLinkedin, dom.shareFacebook, dom.shareEmail].forEach(btn => {
        btn.addEventListener("click", () => {
            const platform = btn.id.split("-")[1];
            showToast(`Shared post on ${platform.toUpperCase()}`);
            dom.shareOverlay.classList.remove("active");
        });
    });

    // Modal Like toggle
    dom.detailLikeBtn.addEventListener("click", () => {
        if (!appState.activePostId) return;
        const updated = appState.toggleLike(appState.activePostId);
        dom.detailLikeCount.innerText = updated.likes;
        dom.detailLikeBtn.classList.toggle("active-like");
    });

    // Sorting selectors dropdown
    dom.sortSelect.addEventListener("change", (e) => {
        appState.sortBy = e.target.value;
        renderFeed();
    });

    // Realtime search text bar
    dom.searchInput.addEventListener("input", (e) => {
        appState.searchQuery = e.target.value;
        renderFeed();
    });

    // Logo reset clicks
    dom.logo.addEventListener("click", (e) => {
        e.preventDefault();
        appState.currentCategory = "All";
        appState.searchQuery = "";
        dom.searchInput.value = "";
        dom.feedTitle.innerText = "All Stories";
        renderCategories();
        renderFeed();
    });

    // Tags construction handlers
    dom.tagsInputField.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === ",") {
            e.preventDefault();
            const val = dom.tagsInputField.value.trim().toLowerCase().replace(/[^a-z0-9]/g, "");
            if (val && !creationTags.includes(val)) {
                creationTags.push(val);
                renderCreationTags();
            }
            dom.tagsInputField.value = "";
        }
    });

    // Dynamic submit draft handler
    dom.createPostForm.addEventListener("submit", (e) => {
        e.preventDefault();
        
        const title = document.getElementById("post-title").value.trim();
        const category = document.getElementById("post-category").value;
        const readTime = parseInt(document.getElementById("post-readtime").value);
        const coverImage = document.getElementById("post-cover").value.trim();
        const contentVal = document.getElementById("post-content").value.trim();

        // Convert standard line-breaks to HTML editorial paragraphs
        const formattedContent = contentVal
            .split("\n\n")
            .map(p => `<p>${p.replace(/\n/g, "<br/>")}</p>`)
            .join("");

        // Construct high-fidelity post object
        const newPost = {
            id: `post-${Date.now()}`,
            title: title,
            author: "You (Author)",
            avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80",
            category: category,
            readTime: readTime || 5,
            coverImage: coverImage || "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&auto=format&fit=crop&q=80",
            tags: creationTags.length > 0 ? creationTags : ["writing"],
            excerpt: contentVal.substring(0, 140) + "...",
            content: formattedContent,
            timestamp: Date.now(),
            likes: 0,
            likedByUser: false,
            comments: [],
            views: 1
        };

        // Commit, close and alert
        appState.addPost(newPost);
        dom.createPostOverlay.classList.remove("active");
        
        // Re-render feed areas
        renderFeed();
        renderCategories();
        renderTrending();
        
        showToast("New Article published!");
    });

    // Discussion comments submission
    dom.commentForm.addEventListener("submit", (e) => {
        e.preventDefault();
        if (!appState.activePostId) return;

        const author = dom.commentAuthorInput.value.trim();
        const text = dom.commentTextInput.value.trim();

        if (author && text) {
            const added = appState.addComment(appState.activePostId, author, text);
            if (added) {
                // Clear input
                dom.commentTextInput.value = "";
                
                // Re-render modal comments section
                const post = appState.posts.find(p => p.id === appState.activePostId);
                renderCommentsList(post.comments);
                dom.detailCommentCount.innerText = post.comments.length;
                
                showToast("Comment added!");
            }
        }
    });
}

// App bootstrapping
function initApp() {
    initTheme();
    setupEventListeners();
    
    // Render view widgets
    renderCategories();
    renderBookmarks();
    renderTrending();
    renderFeed();
}

document.addEventListener("DOMContentLoaded", initApp);
