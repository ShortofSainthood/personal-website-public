// HTML Form
const v_mainHtml = `
    <div id="c_inputDiv">
        <form id="c_form" onsubmit="c_submitButton.disabled = true; v_submitted = true;" method="post" target="c_hiddenIframe" action="https://docs.google.com/forms/d/e/${s_formId}/formResponse"></form>
    </div>
    <div id="c_container">${s_loadingText}</div>
`;
const v_formHtml = `
    <hr>
    <h2 id="c_widgetTitle">${s_widgetTitle}</h2>

    <p>
        Please remember to be civil and use common sense. The comment field only accepts plain text, no HTML or Markdown.
    </p>

    <!--<p>Before leaving a comment, keep in mind that:</p>
    <ol>
        <li><strong class="red">This widget does not work on Neocities.</strong> Please visit the <a href="ADD LINK">off-platform version of this site</a> to comment.</li>
        <li><strong>The comment field only accepts plain text.</strong> No HTML or Markdown.</li>
        <li><strong>Comments are moderated.</strong> Be civil and use common sense.</li>
    </ol>-->

    <div class="commentWrapper">
    <div id="c_nameWrapper" class="c-inputWrapper">
        <label class="c-label c-nameLabel" for="entry.${s_nameId}">${s_nameFieldLabel}:</label><br>
        <input class="c-input c-nameInput" name="entry.${s_nameId}" id="entry.${s_nameId}" type="text" maxlength="${s_maxLengthName}" required>
    </div>

    <div id="c_websiteWrapper" class="c-inputWrapper">
        <label class="c-label c-websiteLabel" for="entry.${s_websiteId}">${s_websiteFieldLabel}:</label><br>
        <input class="c-input c-websiteInput" name="entry.${s_websiteId}" id="entry.${s_websiteId}" type="url" pattern="https://.*">
    </div>
    </div>

    <div id="c_textWrapper" class="c-inputWrapper">
        <label class="c-label c-textLabel" for="entry.${s_textId}">${s_textFieldLabel}:</label><br>
        <textarea class="c-input c-textInput" name="entry.${s_textId}" id="entry.${s_textId}" rows="4" cols="50"  maxlength="${s_maxLength}" required></textarea>
    </div>

    <input class="alt" id="c_submitButton" name="c_submitButton" type="submit" value="${s_submitButtonLabel}" disabled>
`;

// Insert main HTML to page
document.getElementById('c_widget').innerHTML = v_mainHtml;