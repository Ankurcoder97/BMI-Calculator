
  
  const quotes = [
    "Success is not final, failure is not fatal: it is the courage to continue that counts. – Winston Churchill",
    "Happiness depends upon ourselves. – Aristotle",
    "Do what you can, with what you have, where you are. – Theodore Roosevelt",
    "Simplicity is the ultimate sophistication. – Leonardo da Vinci",
    "An investment in knowledge pays the best interest. – Benjamin Franklin",
    "Your time is limited, so don’t waste it living someone else’s life. – Steve Jobs",
    "In the middle of every difficulty lies opportunity. – Albert Einstein",
    "Don’t count the days, make the days count. – Muhammad Ali",
    "It always seems impossible until it’s done. – Nelson Mandela",
    "The best way to predict the future is to create it. – Peter Drucker",
    "Act as if what you do makes a difference. It does. – William James",
    "Dream big and dare to fail. – Norman Vaughan",
    "The secret of getting ahead is getting started. – Mark Twain",
    "Turn your wounds into wisdom. – Oprah Winfrey",
    "Do not pray for an easy life, pray for the strength to endure a difficult one. – Bruce Lee",
    "Opportunities don’t happen. You create them. – Chris Grosser",
    "Courage is grace under pressure. – Ernest Hemingway",
    "Fall seven times and stand up eight. – Japanese Proverb",
    "The journey of a thousand miles begins with one step. – Lao Tzu",
    "Be yourself; everyone else is already taken. – Oscar Wilde"
  ];


  const button  = document.querySelector("button");

  button.addEventListener('click',(event)=>{
    // console.log(event.target);
    // console.log(event.type);
    // console.log(event.clientX);
    // console.log(event.clientY);
      const text = document.getElementById("quote");
      const index =Math.floor(Math.random()*quotes.length);
      text.textContent =quotes[index];
  })

  // document.addEventListener('keyup',(event)=>{//pura page ke upor
  //     if(event.key == 'Enter'){
  //         const text = document.getElementById("quote");
  //       const index =Math.floor(Math.random()*quotes.length);
  //       text.textContent =quotes[index];
  //     }

  // })






