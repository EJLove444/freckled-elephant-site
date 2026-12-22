// The herd, used by the daily puzzle and the memory game.
(()=>{
const COLORS=['#3A2B23','#2F3A63','#5B4694','#7A4F38','#97406A'];
// the forty elephants to collect, a new one each day (they start again after 2027-01-28): name, color, what they wear, about them
const HERD=[['Mabel',2,'bow','Has never once used an alarm clock.'],['Otis',1,'cap','Says he knows a shortcut. He does not.'],['Clementine',4,'daisy','Waters plants that belong to other people.'],['Gus',3,'party','Thinks every day is his birthday.'],
 ['Dot',0,'glasses','Reads the last page first.'],['Winnie',4,'cap','Collects very ordinary rocks.'],['Hank',1,'daisy','Cries at commercials.'],['Pearl',2,'glasses','Knows everyone in town by their dog.'],
 ['Biscuit',3,'bow','Always has a snack. Never shares the good one.'],['Marlow',0,'party','Arrives early, leaves earlier.'],['June',4,'glasses','Is still on chapter one.'],['Fitz',2,'cap','Hums while he thinks. He thinks a lot.'],
 ['Opal',1,'bow','Waves at trains.'],['Rufus',3,'glasses','Lost his glasses. He is wearing them.'],['Tilly',2,'daisy','Picks one flower, then apologizes to the others.'],['Bruno',0,'cap','Gives very long hugs.'],
 ['Hazel',3,'daisy','Has a favorite puddle.'],['Moss',1,'party','Tells the same joke every year. It still works.'],['Birdie',4,'bow','Sings the wrong words with confidence.'],['Sunday',0,'daisy','Is not in a rush, and neither are you.'],
 ['Olive',0,'glasses','Reads the instructions. All of them.'],['Poppy',4,'party','Claps when the plane lands.'],['Walter',1,'cap','Has been about to leave for an hour.'],['Fern',2,'daisy','Names every houseplant.'],
 ['Dolly',3,'bow','Overpacks for one night.'],['Ziggy',2,'party','Knows one dance and does it at weddings.'],['Ruth',1,'glasses','Finishes the crossword in pen.'],['Teddy',3,'cap','Falls asleep during the good part.'],
 ['Plum',4,'daisy','Presses flowers in very serious books.'],['Ike',0,'cap','Will tell you about the weather.'],['Lottie',2,'bow','Writes thank you notes for thank you notes.'],['Bear',1,'daisy','Is not a bear. Has explained this.'],
 ['Nell',3,'glasses','Remembers what you wore last time.'],['Cosmo',1,'party','Makes a wish on every single star.'],['Ivy',0,'bow','Takes the stairs, slowly.'],['Barnaby',4,'cap','Asks for the recipe. Never makes it.'],
 ['Mina',2,'cap','Has a blanket for every room.'],['Toast',3,'daisy','Is always a little bit warm.'],['Estelle',4,'glasses','Tips very well.'],['Moon',0,'party','Stays up late to say goodnight to everyone.']];
window.FE_COLORS=COLORS;window.FE_HERD=HERD;
window.FE_PORTRAIT=([name,c,w])=>`<svg viewBox="30 ${w==='crown'?-50:-26} 400 ${w==='crown'?350:326}" style="color:${COLORS[c]}" role="img" aria-label="${name}"><use href="#mark" x="30" y="36" width="400" height="264"/>${window.FE_WEAR[w]}</svg>`;
})();
