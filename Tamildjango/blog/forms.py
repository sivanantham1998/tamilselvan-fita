from django import forms

class Userform(forms.Form):
    name=forms.CharField(max_length=100,strip=True,required=True)
    email=forms.EmailField()
    message=forms.CharField(widget=forms.Textarea)