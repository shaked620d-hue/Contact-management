
function checkTel(event)
{
    const char = event.key;
    if((char<'0'||char>'9')&&char!='-'&& char !== 'Backspace')
        event.preventDefault();

}
