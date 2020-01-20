
var plantumlBasePath = "http://www.plantuml.com/plantuml/img/"

var codeBlocks = document.getElementsByClassName("language-plantuml");

for (var block_i = 0; block_i < codeBlocks.length; block_i++) {
	block_string = codeBlocks[block_i].innerText
	//UTF8
	block_string = unescape(encodeURIComponent(block_string));
	codeBlocks[block_i].innerHTML = "<img src=\"" + plantumlBasePath + encode64(zip_deflate(block_string, 9)) + "\">";
}
