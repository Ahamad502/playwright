Handling Javascript dialog popup
=============================================

This dialog popups are created using javascript

3 types:
1.Alert popup
2.confirm popup
3.prompt popup

Two approaches:

1. page.on('dialog') -- > Event Listener
2. page.waitForEvent('dialog') -- > Promise-based method

Playwright automatically dismiss the javascript dialog popups:
1. Alert popup --- > closed
2. Confirm --- > Cancel button
3. Prompt --- > Cancel button


Dialog methods:

1. dialog.accept() -- > Ok button
2. dialog.dismiss() -- > click cancel button
3. dialog.message() -- > dialog message
4. dialog.type() -- > dialog type -- > alert, confirm, prompt
5. dialog.defaultValue() -- > default text present in the prompt popup