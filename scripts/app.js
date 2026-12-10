function saveTask(){
    const title = $("#txtTitle").val();
    const desc = $("txtDescription").val();
    const color = $("selColor").val();
    const date = $("selDate").val();
    const status = $("selStatus").val();
    const budget = $("numBudget").val();

    const taskToSave = new Task(title, desc, color, date, status, budget)
}

function init(){
    console.log("hello from the init");
}

window.onload = init;