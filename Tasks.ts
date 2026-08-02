/*


If-Else Tasks
Check if a number is positive, negative, or zero.
Check if a number is even or odd.
Find the largest of two numbers.
Find the largest of three numbers.
Check whether a person is eligible to vote (age >= 18).
Check whether a year is a leap year.
Check whether a character is a vowel or consonant.
Check if a number is divisible by both 3 and 5.
Grade calculator:
90–100 → A
80–89 → B
70–79 → C
Below 70 → Fail
Check if a number is a multiple of 10.
🟢 For Loop Tasks
Print numbers from 1 to 10.
Print numbers from 10 to 1.
Print even numbers from 1 to 50.
Print odd numbers from 1 to 50.
Find the sum of numbers from 1 to 100.
Print the multiplication table of a given number.
Find the factorial of a number.
Count how many numbers are divisible by 3 between 1 and 100.
Print squares of numbers from 1 to 10.
Print cubes of numbers from 1 to 10.
🟢 Mixed (If-Else + For Loop)
Print even and odd numbers from 1 to 20.
Print numbers from 1 to 50 that are divisible by both 3 and 5.
Count how many even and odd numbers are between 1 and 100.
Print all multiples of 7 from 1 to 100.
Print numbers from 1 to 20, but:
If divisible by 3 → print "Fizz"
If divisible by 5 → print "Buzz"
If divisible by both → print "FizzBuzz"
Otherwise print the number.


*/

/*
console.log("---------------1------------------")

let n:number=3

if(n/2==0)
{
    console.log("positive number")
}
else
{
    console.log("negative number")
}
    
*/

/*


console.log("--------------2------------------")

let x:number=98

if(x%2==0)
{
    console.log("even number")
}
else
    {
        console.log("odd number")
    }

    */


/*


console.log("-------------3--------------")

let z=15 , y=20
if(z>y)
{
    console.log(z)
}
else
    {
        console.log(y)
    }



*/

/*

console.log("-------------4-------------")

let x=1 , y=2 , z=3;
if(x>=y && x>=z)
{
    console.log(x)
}
else if (y>=x && y>=z)
{
    console.log(y)
}
else
    {
        console.log(z)
    }

    */


/*

console.log("----------5----------")    

let age:number=-18
if(age>=18)
{
    console.log("you are eligible for vote")
}
else
{
    console.log("you are not eligible for vote")
}


*/


/*
console.log("------------6-----------")

let year:number=365
if(year>=366)
{
    console.log("leap year")
}
else
    {
        console.log("not a leap year")
    }

*/
    

/*


console.log("---------7---------")

let alaphabet:string="a"
if(alaphabet=="a" || "e" || "i" || "o" ||"u")
{
    console.log("vowel")
}
else
{
    console.log("consonet")
}


*/

/*

console.log("------------8------------")

let num:number=15
if(num%3==0 && num%5==0) 
{
    console.log("it is divided")
}
else
{
    console.log("it is not divided")
}

*/


/*

console.log("------------9--------------")

let marks:number=35
if(marks>=90)
{
    console.log("A")
}
else if(marks>=80)
{
    console.log("B")
}
else if(marks>=70)
{
    console.log("C")
}
else
{
    console.log("fail")
}

*/


/*

console.log("------------10------------")
let n:number=100
if(n%10==0)
{
    console.log("it is divisible of 10")
}
else
{
    console.log("it is not divisible of 10")
}

*/
    
/*


console.log("--------------11-------------")

for( let i=0;i<=10;i++)
{
    console.log(i)
}    
    */


/*
console.log("-----------------12----------------")

for( let i=10;i>=1;i--)
{
    console.log(i)
}
    */

/*

console.log("--------------13------------")

for(let i=20;i<=50;i+= 20)
{
    console.log(i)
}

*/

/*

console.log("------------14------------")

for(let y=1;y<=50;y+=2)
{
console.log(y)
}


*/
/*

console.log("----------15-----------")

let x=0
for(z=1;z<=100;z++)
{
    x+=z
}
console.log(x)

*/



console.log("------------16------------")


let res=0
for(let i=1;i<=100;i++)
{
    if(i%3===0)

        {
            res++
        }
}
console.log(res)




/*
console.log("--------------17------------")

for (let i=1;i<=0;i++) 
{
    console.log(i*i);
}

*/

/*
console.log("-----------18------------")

for (let i=1;i<=0;i++) 
{
    console.log(i*i*i);
}

*/


/*

console.log("-----------19-----------")

for (let i=1;i<=20;i++) 
{
    if (i%2==0) 
    {
        console.log(i+"is even")
    } 
    else 
    {
        console.log(i+"is odd")
    }
}

*/



/*

console.log("---------------20-----------------")

for (let i=1;i<=50;i++) 
{
    if (i%3==0 && i%5==0) 
    {
        console.log(i)
    }
}


*/


/*

console.log("--------------21-------------")

let x=0
let y=0

for (let i=1;i<=100;i++) 
    {
    if (i%2==0) 
    {
        x++;
    } else 
    {
        y++;
    }
}

console.log(x)
console.log(y)



*/


/*

console.log("-------------22-------------")

for (let i=1;i<=100;i++) 
{
    if (i%7===0) 
    {
        console.log(i)
    }
}

*/



console.log("--------------23--------------")

for (let i=1;i<=20;i++) 
{
    if (i%3==0 && i%5==0) 
    {
        console.log("fizzbuzz")
    } 
    else if (i%3==0) 
    {
        console.log("fizz",`{i}`)
    } 
    else if (i%5==0) 
    {
        console.log("buzz",`{i}`)
    } 
    else 
    {
        console.log(`"fizz" , ${i}`)
    }
}

