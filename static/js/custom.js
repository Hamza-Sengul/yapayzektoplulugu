// static/js/custom.js

$(document).ready(function() {
    
    // Smooth scroll for anchor links
    $('a[href^="#"]').on('click', function(event) {
        var target = $(this.getAttribute('href'));
        if (target.length) {
            event.preventDefault();
            $('html, body').stop().animate({
                scrollTop: target.offset().top - 100
            }, 1000);
        }
    });

    // Auto-hide alerts after 5 seconds
    $('.alert').delay(5000).fadeOut('slow');

    // Form validation enhancement
    $('form').on('submit', function() {
        var submitBtn = $(this).find('button[type="submit"]');
        if (submitBtn.length) {
            submitBtn.prop('disabled', true);
            submitBtn.html('<span class="spinner-border spinner-border-sm me-2"></span>Gönderiliyor...');
        }
    });

    // Image lazy loading
    $('img[data-src]').each(function() {
        var img = $(this);
        img.attr('src', img.data('src'));
        img.removeAttr('data-src');
    });

    // Tooltip initialization
    var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    var tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });

    // Navbar active link
    var currentPath = window.location.pathname;
    $('.navbar-nav .nav-link').each(function() {
        var linkPath = $(this).attr('href');
        if (currentPath === linkPath || (linkPath !== '/' && currentPath.startsWith(linkPath))) {
            $(this).addClass('active');
        }
    });

    // Search functionality
    $('#searchForm').on('submit', function(e) {
        var searchQuery = $('#searchInput').val().trim();
        if (searchQuery === '') {
            e.preventDefault();
            $('#searchInput').focus();
        }
    });

    // File upload preview
    $('input[type="file"]').on('change', function() {
        var file = this.files[0];
        if (file && file.type.startsWith('image/')) {
            var reader = new FileReader();
            var preview = $(this).siblings('.image-preview');
            
            reader.onload = function(e) {
                if (preview.length === 0) {
                    preview = $('<img class="image-preview img-thumbnail mt-2" style="max-width: 200px;">');
                    $(this).after(preview);
                }
                preview.attr('src', e.target.result);
            }.bind(this);
            
            reader.readAsDataURL(file);
        }
    });

    // Confirm delete actions
    $('.btn-danger[data-action="delete"]').on('click', function(e) {
        if (!confirm('Bu işlemi gerçekleştirmek istediğinizden emin misiniz?')) {
            e.preventDefault();
        }
    });

    // Dynamic form fields
    $('.add-form-field').on('click', function() {
        var template = $(this).data('template');
        var container = $(this).data('container');
        $(container).append(template);
    });

    // Character counter for textareas
    $('textarea[maxlength]').each(function() {
        var maxLength = $(this).attr('maxlength');
        var counter = $('<small class="text-muted form-text">0/' + maxLength + ' karakter</small>');
        $(this).after(counter);
        
        $(this).on('input', function() {
            var currentLength = $(this).val().length;
            counter.text(currentLength + '/' + maxLength + ' karakter');
            
            if (currentLength > maxLength * 0.9) {
                counter.removeClass('text-muted').addClass('text-warning');
            } else {
                counter.removeClass('text-warning').addClass('text-muted');
            }
        });
    });

    // Auto-resize textareas
    $('textarea').each(function() {
        this.setAttribute('style', 'height:' + (this.scrollHeight) + 'px;overflow-y:hidden;');
    }).on('input', function() {
        this.style.height = 'auto';
        this.style.height = (this.scrollHeight) + 'px';
    });

    // Back to top button
    var backToTop = $('<button id="backToTop" class="btn btn-primary position-fixed" style="bottom: 20px; right: 20px; z-index: 1000; display: none;"><i class="fas fa-arrow-up"></i></button>');
    $('body').append(backToTop);

    $(window).scroll(function() {
        if ($(this).scrollTop() > 200) {
            backToTop.fadeIn();
        } else {
            backToTop.fadeOut();
        }
    });

    backToTop.on('click', function() {
        $('html, body').animate({scrollTop: 0}, 600);
    });

    // Dark mode toggle (optional)
    var darkModeToggle = $('#darkModeToggle');
    if (darkModeToggle.length) {
        darkModeToggle.on('click', function() {
            $('body').toggleClass('dark-mode');
            localStorage.setItem('darkMode', $('body').hasClass('dark-mode'));
        });

        // Load dark mode preference
        if (localStorage.getItem('darkMode') === 'true') {
            $('body').addClass('dark-mode');
        }
    }

    // Copy to clipboard functionality
    $('.copy-btn').on('click', function() {
        var targetId = $(this).data('target');
        var targetElement = $(targetId);
        var textToCopy = targetElement.text() || targetElement.val();
        
        navigator.clipboard.writeText(textToCopy).then(function() {
            // Show success message
            var btn = $('.copy-btn');
            var originalText = btn.html();
            btn.html('<i class="fas fa-check me-2"></i>Kopyalandı!');
            setTimeout(function() {
                btn.html(originalText);
            }, 2000);
        });
    });

    // Infinite scroll for blog/events (optional)
    var loadMoreBtn = $('#loadMore');
    if (loadMoreBtn.length) {
        loadMoreBtn.on('click', function() {
            var page = $(this).data('page');
            var url = $(this).data('url');
            
            $.get(url, {page: page}, function(data) {
                $('#content-container').append(data.html);
                loadMoreBtn.data('page', page + 1);
                
                if (!data.has_next) {
                    loadMoreBtn.hide();
                }
            });
        });
    }

    // Form auto-save (for long forms)
    var autoSaveForms = $('form[data-autosave="true"]');
    if (autoSaveForms.length) {
        autoSaveForms.each(function() {
            var form = $(this);
            var formId = form.attr('id') || 'form-' + Math.random().toString(36).substr(2, 9);
            
            // Load saved data
            var savedData = localStorage.getItem('autosave-' + formId);
            if (savedData) {
                var data = JSON.parse(savedData);
                Object.keys(data).forEach(function(key) {
                    form.find('[name="' + key + '"]').val(data[key]);
                });
            }
            
            // Save data on change
            form.on('change input', function() {
                var formData = {};
                form.find(':input').each(function() {
                    if (this.name) {
                        formData[this.name] = $(this).val();
                    }
                });
                localStorage.setItem('autosave-' + formId, JSON.stringify(formData));
            });
            
            // Clear saved data on successful submit
            form.on('submit', function() {
                localStorage.removeItem('autosave-' + formId);
            });
        });
    }

    // AJAX CSRF Token setup for Django
    function getCookie(name) {
        var cookieValue = null;
        if (document.cookie && document.cookie !== '') {
            var cookies = document.cookie.split(';');
            for (var i = 0; i < cookies.length; i++) {
                var cookie = cookies[i].trim();
                if (cookie.substring(0, name.length + 1) === (name + '=')) {
                    cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
                    break;
                }
            }
        }
        return cookieValue;
    }

    var csrftoken = getCookie('csrftoken');

    $.ajaxSetup({
        beforeSend: function(xhr, settings) {
            if (!(/^http:.*/.test(settings.url) || /^https:.*/.test(settings.url))) {
                xhr.setRequestHeader("X-CSRFToken", csrftoken);
            }
        }
    });

    // Event registration AJAX
    $('.register-event').on('click', function(e) {
        e.preventDefault();
        var button = $(this);
        var eventId = button.data('event-id');
        var action = button.data('action'); // 'join' or 'leave'
        
        $.post('/etkinlikler/' + action + '/' + eventId + '/', function(data) {
            if (data.success) {
                location.reload();
            } else {
                alert(data.message);
            }
        });
    });

    // Like/Unlike functionality (for blog posts)
    $('.like-btn').on('click', function(e) {
        e.preventDefault();
        var button = $(this);
        var postId = button.data('post-id');
        var likeCount = button.find('.like-count');
        
        $.post('/blog/like/' + postId + '/', function(data) {
            likeCount.text(data.like_count);
            if (data.liked) {
                button.find('i').removeClass('far').addClass('fas');
            } else {
                button.find('i').removeClass('fas').addClass('far');
            }
        });
    });

    // Real-time notifications (WebSocket - optional)
    if (typeof WebSocket !== 'undefined' && window.location.protocol === 'https:') {
        // WebSocket connection for real-time notifications
        // Bu kısım daha ileri seviye bir özellik
    }

    // Initialize all components
    initializeComponents();
});

function initializeComponents() {
    // Initialize any third-party components here
    
    // Prism.js for code highlighting (if using)
    if (typeof Prism !== 'undefined') {
        Prism.highlightAll();
    }
    
    // Initialize charts if any
    initializeCharts();
}

function initializeCharts() {
    // Chart.js initialization for statistics pages
    var ctx = document.getElementById('statisticsChart');
    if (ctx) {
        // Chart implementation here
    }
}

// Utility functions
function showNotification(message, type = 'info') {
    var alertClass = 'alert-' + type;
    var alert = $('<div class="alert ' + alertClass + ' alert-dismissible fade show position-fixed" style="top: 100px; right: 20px; z-index: 1050;">' +
        '<button type="button" class="btn-close" data-bs-dismiss="alert"></button>' +
        message + '</div>');
    
    $('body').append(alert);
    
    setTimeout(function() {
        alert.fadeOut(function() {
            $(this).remove();
        });
    }, 5000);
}

function formatDate(date) {
    return new Intl.DateTimeFormat('tr-TR').format(new Date(date));
}

function validateEmail(email) {
    var re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Export functions for global use
window.AIToplulugu = {
    showNotification: showNotification,
    formatDate: formatDate,
    validateEmail: validateEmail
};