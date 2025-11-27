const Visca = document.querySelector("#Barcelona");
const Hala = document.querySelector("#Real-Madrid");
const Football = document.querySelector("#El-Classico");
const info = document.querySelector(".text");

function resetBtn () {
    Visca.classList.remove("active");
    Hala.classList.remove("active");
    Football.classList.remove("active");
}


// ------------------------------------------------------------
const barcelonaText = `Barcelona is one of the most beautiful and popular cities in Spain. It is located on the northeastern coast of the country near the Mediterranean Sea. Barcelona is famous for its rich history, unique culture, delicious food, and amazing architecture.

One of the most iconic landmarks in Barcelona is the Sagrada Família, a large basilica designed by Antoni Gaudí. His work can be seen all around the city, including Park Güell and Casa Batlló. These buildings make Barcelona look creative and artistic.

The city is also known for its football club, FC Barcelona, one of the most successful teams in the world. Camp Nou, the home stadium of FC Barcelona, is a popular place for tourists and football fans.

Barcelona has beautiful beaches where people can relax, swim, or enjoy the sunshine. The city also has many museums, restaurants, and shopping streets like La Rambla, where visitors can explore local culture and enjoy street performers.`

// -----------------------------------
const realMadridText = `Real Madrid is one of the most famous and successful football clubs in the world. 
The club was founded in 1902 in Madrid, the capital of Spain. Real Madrid is known for 
its rich history, strong team spirit, and world-class players.

The club has won many national and international trophies, including La Liga titles and 
the UEFA Champions League. Real Madrid holds the record for the most Champions League 
titles, which makes the club a symbol of success in international football.

Real Madrid plays its home matches at Santiago Bernabéu Stadium, one of the most iconic 
stadiums in the world. Millions of fans visit the stadium every year to watch matches 
and support the team.

`
// -----------------------------------
const elClassicoText = `El Clásico is the name of the football match between the two biggest clubs in Spain: FC Barcelona and Real Madrid. This match is one of the most famous and exciting football games in the world. Millions of fans watch it on TV, and stadium tickets are always sold out.

The rivalry between the two clubs is very strong, not only because they are great football teams, but also because of history, culture, and competition for trophies. Both teams have some of the best players in football history, and many unforgettable moments happened during El Clásico.

Matches between Barcelona and Real Madrid are usually fast, emotional, and full of goals. Players give everything to win because this game means more than just three points — it is about pride, respect, and football tradition.

Today, El Clásico continues to be one of the most important and exciting football matches in the world, watched by fans from every country.`

// ---------------------------------------------------------------
function resetBtn() {
    Visca.classList.remove("active");
    Hala.classList.remove("active");
    Football.classList.remove("active");
}

Visca.addEventListener("click", function() {
    resetBtn();
    info.textContent = barcelonaText;
    Visca.classList.add("active");
});

Hala.addEventListener("click", function() {
    resetBtn();
    info.textContent = realMadridText;
    Hala.classList.add("active");
});

Football.addEventListener("click", function() {
    resetBtn();
    info.textContent = elClassicoText;
    Football.classList.add("active");
});