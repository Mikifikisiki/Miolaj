let liczba = 0;
let time = 2000;
let div = document.getElementById("liczba");
let button = document.getElementById("b1");
let button2 = document.getElementById("Miolaj");
let wyn = document.getElementById("wynik");
let wynik = 0;
let flag = false;
function randomLiczba()
{
    setInterval(() => {
        if(wynik==10)
        {
            document.body.innerHTML = "Wygrałeś";
            document.body.style.textAlign = "center";
            document.body.style.fontSize = "1200%";
            document.body.style.paddingTop = "300px";
            return 1;
        }
        liczba =Math.floor(Math.random()*100)
        div.innerHTML = liczba;
        flag = true
        console.log(liczba);
        }, time);
}
function check()
{
    let divide = false;
    let contain = false;
        if(liczba%10==7)
        {
            contain = true;
        }else if((liczba-liczba%10)==70)
        {
            contain = true;
        }
    
    if(liczba%7==0)
    {
        divide = true;
    }
    if(divide===true || contain===true)
    {  
        if(flag)
        {
            wynik+=1;
            flag = false;
            wyn.innerHTML = wynik;
        }
        
        console.log("podziele "+ wynik);
        return true;
        
    }else
    {
        if(flag)
            {
                wynik-=1;
                flag = false;
                wyn.innerHTML = wynik;
            }
        console.log("nie podziele "+ wynik);
        return false;
    }
}
function disaper()
{
    button.style.display="none";  
    button2.style.display="block";  
}

