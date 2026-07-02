
         const rep=document.getElementById('Q');
         let tabrep=[];
         const reponses=['c','a','b','a','c'];
         let verifTableau=[];
         const allquest=document.querySelectorAll('.quest');
         const aide=document.querySelector('.aide');
         const text=document.querySelector('.text');
         const note=document.querySelector('.note');

          rep?.addEventListener('submit',(e)=>{
                e.preventDefault();
                tabrep=[];
                for( let i=1;i<6;i++){
                   tabrep.push(document.querySelector('input[name="q${i}"]:checked').value); 
                }
             verifFunc(tabrep);
             afficheresultat(verifTableau);
             couleursFonction(verifTableau);
             console.log(tabrep);  
             tabrep=[]; 
          })

          function verifFunc(tabrep){
            verifTableau=[];
            for( let j=0 ; j<5 ; j++ ){
              if(tabrep[j]===reponses[j]){
                verifTableau.push(true);
              }else{
                verifTableau.push(false);
              }
            }
             verifTableau=[];
          }

       (function afficheresultat(verifTableau){
          const nbFautes=verifTableau.filter(el => el !== true).length;
            switch(nbFautes){
              case 0:
                text.innerText="Bravo,c'est un sans faute ";
                note.innerText="5/5";
                aide.innerText="";
              break;
              case 1:
                text.innerText="vous y etes presque ";
                note.innerText="4/5";
                aide.innerText="Retentez votre chance sur les cases rouges,et revalidez";
              break;
              case 2:
                text.innerText="Assez bien ";
                note.innerText="3/5";
                aide.innerText="Retentez votre chance sur les cases rouges,et revalidez";
              break;
              case 3:
                text.innerText="passable ";
                note.innerText="2/5";
                aide.innerText="Retentez votre chance sur les cases rouges,et revalidez";
              break;
              case 4:
                text.innerText="ameliore-toi ";
                note.innerText="1/5";
                aide.innerText="Retentez votre chance sur les cases rouges,et revalidez";
              break;
              case 2:
                text.innerText="Nul à chier";
                note.innerText="3/5";
                aide.innerText="Retentez votre chance sur les cases rouges,et revalidez";
              break;
            }
         })()
         
         (function couleursFonction(tabvalBool,length){
          for ( let j=0 ; j<tabvalbool.length ; j++){
            if(tabvalbool[j] === true){
              allquest[j].style.background='lightgreen';
            }else{
              allquest[j].classList.add('echec');

                setTimeout(()=>{
                  allquest[j].classList.remove('echec');
                },500)
            }
          }
         })()
         
         
         allquest.forEach(item=>{
          item.addEvantListener('click',()=>{
            item.style.background="white";
            item.classList.remove('echec');
          });
        });
        