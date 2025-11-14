import $ from 'jquery'

const Scripts = () => {

    $('#scripts').html("");
    const scrpt = ['js/jquery-3.4.1.min.js','js/mmenu.min.js','js/tippy.all.min.js','js/simplebar.min.js','js/bootstrap-slider.min.js','js/snackbar.js','js/clipboard.min.js','js/counterup.min.js','js/magnific-popup.min.js','js/slick.min.js','js/custom.js'];

    for (let i = 0; i < scrpt.length; i++) {
        const src = scrpt[i];
        let script = document.createElement('script');
        script.src = src;
        document.getElementById("scripts").appendChild(script);
    }
    
    // if (localStorage.getItem('login_data') != null) {
    //     setTimeout(function () {
    //         localStorage.removeItem('login_data');
    //         navigate('/');
    //     }, 3600000)
    // }
}

export default Scripts