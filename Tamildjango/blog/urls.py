from django.urls import path
from .views import homePage,footerPage,mainContent,main,contact,demoform,studentform,createstudent,student_list,delete_data,update_data


urlpatterns=[
    path("home/",homePage,name="home"),
    path("footer/",footerPage,name="footer"),
    path("main/",main),
    path("main/<str:id>",mainContent,name="main"),
    path("contactus/",contact),
    path("forms/",demoform),
    path("stuform/",studentform),
    path("students/",student_list),
    path("stuform/add/",createstudent),
    path("student/delete/<int:id>",delete_data,name='delete_stu'),
    path("student/edit/<int:id>/",update_data,name="edit_stu")
]