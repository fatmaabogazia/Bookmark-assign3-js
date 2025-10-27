
var siteNameInput = document.getElementById("siteName");
var siteLinkInput = document.getElementById("siteLink");

// console.log(siteNameInput);

var bookmarks = [];

var regex = {
    siteName: /^[^\s][A-Za-z 0-9]{1,50}[^\s]$/,
    siteLink: /https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()!@:%_\+.~#?&\/\/=]*)/
}

if (localStorage.getItem("bookmarks") != null) {
    //         parse ==> بتحول من سترنج ل object    
    bookmarks = JSON.parse(localStorage.getItem("bookmarks"));
    readBookmark();
}

// if (siteNameInput.value == "" || siteLinkInput.value == "") {
//     siteNameInput.classList.remove("is-invalid")
//     siteNameInput.classList.remove("is-valid")
//     siteLinkInput.classList.remove("is-valid")
//     siteLinkInput.classList.remove("is-invalid")
// }

function submitToAdd() {
    var bookmark = {
        name: siteNameInput.value,
        url: siteLinkInput.value,
    };

    if (siteNameInput.classList.contains("is-valid") && siteLinkInput.classList.contains("is-valid")) {
        bookmarks.push(bookmark);
        clearForm();
    } else {
        Swal.fire({
            showCloseButton: true,
            showConfirmButton: false,
            html: `<div style ="display: flex; justify-content: left;"> <div style="width: 20px; height: 20px; border-radius: 50%; background-color: #F15F5D; display:inline-block;"> </div>
            <div style="width: 20px; height: 20px; border-radius: 50%; background-color: #FEBE2E; display:inline-block ; margin-inline:5px"> </div>
            <div style="width: 20px; height: 20px; border-radius: 50%; background-color: #4DB748; display:inline-block"> </div> 
            </div> 
            <div style="text-align: left; font-size: 21px; font-weight: 500; margin-block: 30px; font-family: Bree Serif, serif "> Site Name or Url is not valid, Please follow the reles below :</div>
            <div style="text-align:left"> <i class="fa-regular fa-circle-right" style="color: #bd0f21;"></i> Site name must contain at least 3 characters  </div>
            <div style="text-align:left ; margin-top:20px"> <i class="fa-regular fa-circle-right" style="color: #bd0f21;"></i> Site URL must be a valid one </div>
            `,
            customClass: {
                title: 'titleِ-alert',
            }
        });
    }

    localStorage.setItem("bookmarks", JSON.stringify(bookmarks));

    readBookmark();
}

function readBookmark() {

    cartona = "";

    for (var i = 0; i < bookmarks.length; i++) {
        cartona += `
                        <tr>
                            <th scope="row">${i + 1}</th>
                            <td>${bookmarks[i].name}</td>
                            <td><button type="button" class="btn" id="btnVisit" onclick="visitLocation(${i})"><i class="fa-solid fa-eye"></i>
                                    Visit</button> </td>
                            <td><button type="button" class="btn" id="btnDelete" onclick="deletBookmark(${i})"><i
                                        class="fa-solid fa-trash-can"></i>Delete</button></td>
                        </tr>
    `
    }

    document.getElementById("myTbody").innerHTML = cartona;

}

function deletBookmark(index) {
    bookmarks.splice(index, 1);

    localStorage.setItem("bookmarks", JSON.stringify(bookmarks));

    readBookmark();
}

function validationInputs(element) {
    if (regex[element.id].test(element.value)) {
        element.classList.add("is-valid");
        element.classList.remove("is-invalid");
    }
    else {
        element.classList.add("is-invalid");
        element.classList.remove("is-valid");
    }

    if (element.value == "" || element.value == "") {
        element.classList.remove("is-invalid");
        element.classList.remove("is-valid");
        element.classList.remove("is-valid");
        element.classList.remove("is-valid");
    }
}

function clearForm() {
    siteNameInput.value = null;
    siteLinkInput.value = null;

    siteNameInput.classList.remove("is-valid");
    siteLinkInput.classList.remove("is-valid");
}

function visitLocation(index) {
    // window.location.href = bookmarks[index].url;
    window.open(bookmarks[index].url, "_blank");
    console.log(bookmarks[index].url);
}


