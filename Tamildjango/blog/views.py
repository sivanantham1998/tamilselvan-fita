from django.shortcuts import render,redirect
from django.http import HttpResponse
from .forms import Userform,StudentForm
from .models import Student
# Create your views here.
def homePage(request):
    # return HttpResponse("Hello welcome")
    name="Tamil"
    qualification="BE"
    age=15
    role="user"
    return render(request,'index.html',{"name":name,"qua":qualification,"age":age,"role":role})

def main(request):
    return render(request,"main.html")

def mainContent(request,id):
    # return HttpResponse(f"Url id is:{id}")
    ar=["html","css","js"]
    return render(request,"main.html",{"id":id,"ar":ar})

def demoform(request):
    form=Userform()
    if request.method=='POST':
        form=Userform(request.POST)
        if(form.is_valid()):
            print("valid form")
    else:
        Userform()
    return render(request,"form.html",{"form":form})

def contact(request):
    return render(request,"contact.html")

def footerPage(request):
    return render(request,"footer.html")
    # return HttpResponse("Footer section")

def studentform(request):
    form=StudentForm()
    return render(request,"studentform.html",{"stuform":form})

def createstudent(request):
    context={
        "student_form":StudentForm
    }
    if request.method=="POST":
        formdata=StudentForm(request.POST)
        if formdata.is_valid():
            formdata.save()
            return redirect("/students/")
    return render(request,"studentform.html",context)

def student_list(request):
    student=Student.objects.all()
    return render(request,"studentform.html",{'stu':student})

def delete_data(req,id):
    delete_res=Student.objects.get(id=id)
    delete_res.delete()
    return redirect("/students/")

def update_data(req,id):
    selected_data=Student.objects.get(id=id)

    context={
        'student_form':StudentForm(instance=selected_data)
    }

    if req.method=="POST":
        data=StudentForm(req.POST,instance=selected_data)
        if data.is_valid():
            data.save()
            return redirect("/students/")

    return render(req,"form.html",context)