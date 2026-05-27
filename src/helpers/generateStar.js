export const generateStars=(score)=> {
    const fullStars = Math.round(score);
    const emptyStars = 5 - fullStars;
    let starsHTML = '';

    for (let i = 0; i < fullStars; i++) {
        starsHTML += '<img src="./public/img/fillstar.svg" alt="fillstar">';
    }

    for (let i = 0; i < emptyStars; i++) {
        starsHTML += '<img src="./public/img/emptystar.svg" alt="emptystar">';
    }

    return starsHTML;
}