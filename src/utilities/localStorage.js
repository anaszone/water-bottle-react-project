
const getCartFromLocalStorage = () => {
    const storedCardString = localStorage.getItem('cart');

    if( storedCardString )
    {
        const storedCart = JSON.parse(storedCardString);
        return storedCart;
    }
    return [];

}

const saveCartToLocalStorage = cart => {

    const cartStringified = JSON.stringify(cart);
    localStorage.setItem('cart', cartStringified );
}

const addItemCartToLocalStorage = id => {
    const cart = getCartFromLocalStorage();
    cart.push(id);

    saveCartToLocalStorage(cart);
    
}

 const removeFromLocalStorage = id => {
        const storedCart = getCartFromLocalStorage();
        const remainingCart = storedCart.filter( storedID => storedID !== id  );
        saveCartToLocalStorage(remainingCart);
    }

export{ getCartFromLocalStorage as getStoreCart,
    addItemCartToLocalStorage as addToStoreCart,
    removeFromLocalStorage as removeFromCart };