let xp=0;
let health=100;
let gold= 50;
let currentweapon=0;
let monsterhealth;
let fighting=0;
let inventory=["stick"]
const button1=document.querySelector("#button1");
const button2=document.querySelector("#button2");
const button3=document.querySelector("#button3");
const text=document.querySelector("#text");
const xptext=document.querySelector("#xptext");
const healthtext=document.querySelector("#healthtext");
const goldtext=document.querySelector("#goldtext");
const monstername=document.querySelector("#monstername");
const monsterhealthtext=document.querySelector("#monsterhealthtext");
const monsterStats=document.querySelector("#monsterStats");
const weapons=
[
      {Name:"stick",power:5},
      {Name:"dagger",power:20},
      {Name:"claw hammer",power:50},
      {Name:"sword",power:100}
]
const monstors=
[
{Name:"slime" ,level:2, health:15},
{Name:"the beast" ,level:8, health:60},
{Name:"the dragon" ,level:20, health:300}
]
const locations=[
      {Name:"downtown",
            "button text":["go to store", "got to cave", "Fight dragon"],
            "button function":[Gostore,Gocave,Fightdragon],
            text: "Welcome to the TOWN..you See asign of A \"store\""
      },
      {Name:"store",
            "button text":["buy a soul(10gold)", "buy a weapon(20gold)", "go backtown"],
            "button function":[buysoul,buyweapn,gotown],
            text: " welcome ;) you are in the store"
      }
      ,{Name:"cave",
            "button text":["fight slime", "fight the beast", "go backtown"],
            "button function":[fightslime,fightbeast,gotown],
            text: "oh be carful you are in cave!"
      }
      ,{Name:"fighting",
             "button text":["attack", "dodge", "go backtown"],
            "button function":[attack,dodge,gotown],
            text: "oh be carful you are in cave!"

      }
      ,{Name:"kill the monster",
             "button text":["go to back twon", "go back town", "go backtown"],
            "button function":[gotown,gotown,easteregg],
            text:'The monster screams "argg"!!as died ..you gain exprinance points and find a gold '

      },
      {Name:"lose",
             "button text":["restrat", "restart", "restrat"],
            "button function":[restrat,restrat,restrat],
            text:"you lose"
      },
      {Name:"wingame",
             "button text":["replay", "replay", "replay"],
            "button function":[restrat,restrat,restrat],
            text:"you defeat the dragon !! you win the game "
      }, {Name:"easter egg",
             "button text":["2", "8", "go backtown"],
            "button function":[picktwo,pickeight,gotown],
            text:"you find secret room..pick a number above. the  TEN numbers will be randomly chosen between 0 and 10 '\n' ,if the number you choose matches one of random number...you win!! "
      }

]

//short comment multi ....line comment /**/
    button1.onclick=Gostore;
      button2.onclick=Gocave;
      button3.onclick=Fightdragon;
function update(location)
      { 
      monsterStats.style.display= "none";
      button1.innerText=location["button text"][0];
      button2.innerText=location["button text"][1];
      button3.innerText=location["button text"][2];
      button1.onclick=location["button function"][0];
      button2.onclick=location["button function"][1];
      button3.onclick=location["button function"][2];
      text.innerText=location.text;}

      function gotown()
      {     update(locations[0]);
            

      }
      
      function Gostore()
      { update(locations[1])
            

      }
      function Gocave()
      {update(locations[2]);

      }
     
      function buysoul(){
            if(gold >=10)
           { gold -=10;
            health +=10;
            goldtext.innerText=gold;
            healthtext.innerText=health;
            text.innerText="done !! ";}
      
            else
                  text.innerText=" you dont have enough gold to buy souls!!";
      }
      function buyweapn()
      { if(currentweapon < weapons.length-1)
            {
             if(gold > 20)
                  {
                        gold-=20; 
                         goldtext.innerText=gold;
                        currentweapon++;
                        let newgun = weapons[currentweapon].Name;
                        text.innerText=" you have a new weapon It`s amazing.. "+newgun+".";
                        inventory.push(newgun);
                        text.innerText +="  you have in your in inventory:  "+ inventory; 
                  }
                  else   
                     { text.innerText=".... you dont have enough gold to buy A weapon !!";
                        button2.innerText="sell a weapon for 15 gold";
                        button2.onclick=sellweapon;

                     }         
            }     

      }
function sellweapon(){
 if((inventory.length-1)>= 1)
{ 
      gold= gold+15;
      goldtext.innerText=gold;
      let currentweapon =inventory.shift(); //scoped on to this statement;
      text.innerText="you sold.."+ currentweapon + "\n.";
      text.innerText +="you have in your inventory a "+inventory + ".";
}
else
      text.innerText="  don`t sell your only weapon !!";
}
      function fightslime()
      {
            fighting=0;
            gofight();
      }
      function  fightbeast()
      {   
            fighting=1;
            gofight();}
      function Fightdragon()
      {   
            fighting=2;
            gofight();}
      function gofight(){
            update(locations[3]);
            monsterhealth=monstors[fighting].health;
            monsterStats.style.display= "block";
            monstername.innerText=monstors[fighting].Name;
            monsterhealthtext.innerText =monsterhealth;  
      }
      function attack()
      {
            text.innerText="The"+monstors[fighting].Name +"is attacking......";
       text.innerText += "you are attacking with..."+ weapons[currentweapon].Name+".";
      
      
            if(hitmonster())
            { health -=getmonsterattackvalue(monstors[fighting].level);

            }
            else
               {  text.innerText +="...You did`t hit ";}

            monsterhealth -=weapons[currentweapon].power+Math.floor(Math.random()*xp)+1;
            healthtext.innerText=health;
            monsterhealthtext.innerText=monsterhealth;
            if(health<=0)
            {lose();
            }
            else if(monsterhealth<=0)
            { if(fighting==2)
            {
                  wingame();
            }
            else
              {   diedmonster();}
            if(Math.random()<= .2 && inventory.length !== 1)
            { text.innerText = "your " + inventory.pop() + "is broken .";
                  currentweapon --;
            }}
      }


      function hitmonster()
      {
            return Math.random() > .3 || health < 20;
      }
      function getmonsterattackvalue(level) 
      { let hit=(level*4)-(Math.floor(Math.random()*xp));
            console.log(hit);
            return hit;
      }

      function dodge()
      { text.innerText="your doduge fighting with     "+ monstors[fighting].Name+".";

      }
      function diedmonster()
      { gold +=Math.floor(monstors[fighting].level*6.7);
            xp +=monstors[fighting].level;
            goldtext.innerText=gold
            xptext.innerText=xp;
            update(locations[4]);

      }
function lose()
{ update(locations[5]);

}
function wingame()
{
      gold +=Math.floor(monstors[fighting].level*6.7);
      xp +=monstors[fighting].level;
       goldtext.innerText=gold
        xptext.innerText=xp;
        update(locations[6])
}


function restrat(){
 xp=0;
health=100;
gold= 50;
inventory =["stick"];
currentweapon =0;
 goldtext.innerText=gold;
 healthtext.innerText=health;
 xptext.innerText=xp;
      gotown();}
function easteregg()
{ update(locations[7]);

 } 
 function pickeight()
 {
      pick(8);
 }
 function picktwo()
 {
      pick(2);
      
 }
 function pick(guess) {
      let numbers=[]
      while(numbers.length<10)
      {
            numbers.push(Math.floor(Math.random()*11));
      }
      text.innerText="you picked"+guess+"...here are the random numbers\n";
      for(let i=0;i<10;i++)
      {
            text.innerText += numbers[i]+ "\n";
      } if(numbers.indexOf(guess) !== -1)

      {
              text.innerText += "Right !! you won 20 gold ";
              gold +=20;
              goldtext.innerText=gold
            }
      else
      { text.innerText += " wrong... you lose -10 souls";
              health -=10;
              healthtext.innerText=health;

      }
      if (health<=0)
      {
             
             lose();
      }
 }
  