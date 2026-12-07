const $ = (e) => document.querySelector(e);
const $$ = (a) => document.querySelectorAll(a);

let disp_words_list = $(".all_words ul.words_list");
words_list.forEach(el =>{
const li = document.createElement("li");
li.innerHTML = `
<h3>${el.word}</h3>
<p>${el.means}</p>
<p>
<b><i>Domaine d'usage : </i></b>
<span>${el.usage}</span>
</p>
`
disp_words_list.appendChild(li);
})
