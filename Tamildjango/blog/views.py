from django.shortcuts import render
from django.http import HttpResponse
from .forms import Userform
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