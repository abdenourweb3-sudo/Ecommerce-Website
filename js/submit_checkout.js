const scriptURL = "https://script.google.com/macros/s/AKfycbzc_eSLGhnBPYjsj7GWqvW9vumkI5APG435G2gcMYaSoAbusDlNiaqDeTcZzjCKC0qC/exec"

var form = document.getElementById("form_contact");

form.addEventListener("submit",(e) => {

    e.preventDefault()

    fetch(scriptURL,{
        method: "POST",
        body: new FormData(form),
    })
    .then ((response) => {
        setTimeout(()=> {
            localStorage.removeItem("cart")
            window.location.reload()
        },3000)
    })
    .catch((error)=> console.error("eroor!", error.message))

})

