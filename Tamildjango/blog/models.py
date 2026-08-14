from django.db import models

# Create your models here.
class category(models.Model):
    name=models.CharField(max_length=100)

class Product(models.Model):
    # cate=models.OneToOneField(category,on_delete=models.CASCADE)
    # cate=models.ManyToManyField(category)
    name=models.CharField(max_length=200)
    price=models.DecimalField(max_digits=10, decimal_places=2)
    created_at=models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name


class Student(models.Model):
    name=models.CharField(max_length=100)
    roll_no=models.IntegerField(unique=True)
    email=models.EmailField(unique=True)
