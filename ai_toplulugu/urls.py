from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static

urlpatterns = [
    path('admin/', admin.site.urls),
    path('', include('apps.main.urls')),
    path('blog/', include('apps.blog.urls')),
    path('etkinlikler/', include('apps.events.urls')),
    path('uyeler/', include('apps.members.urls')),
   
]

admin.site.site_header = "AI Topluluğu Yönetim Paneli"
admin.site.site_title = "AI Topluluğu Admin"
admin.site.index_title = "Yönetim Paneli"

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
    urlpatterns += static(settings.STATIC_URL, document_root=settings.STATICFILES_DIRS[0])