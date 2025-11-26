from django.urls import path
from . import views

urlpatterns = [
    path('register/', views.register, name='register'),
    path('login/', views.login, name='login'),
    path('logout/', views.logout, name='logout'),
    path('profile/', views.UserProfileView.as_view(), name='user-profile'),
    path('addresses/', views.ShippingAddressListCreateView.as_view(), name='shipping-address-list-create'),
    path('addresses/<int:pk>/', views.ShippingAddressDetailView.as_view(), name='shipping-address-detail'),
]