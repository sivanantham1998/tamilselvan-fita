from django.urls import path
from .views import homePage,footerPage,mainContent,main,contact,demoform


urlpatterns=[
    path("home/",homePage,name="home"),
    path("footer/",footerPage,name="footer"),
    path("main/",main),
    path("main/<str:id>",mainContent,name="main"),
    path("contactus/",contact),
    path("forms/",demoform)
]