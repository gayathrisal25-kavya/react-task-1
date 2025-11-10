import React from 'react'

import {useState} from 'react';
function subscribe(){
    const[isSubscribed,setIsSubscribe]=useState(false);
    return(
        <div>
            <button onClick={()=>setIsSubscribe(!isSubscribed)}>{isSubscribed? 'unsubscribe':'subscribe'}</button>
        </div>
    );

}
export default subscribe