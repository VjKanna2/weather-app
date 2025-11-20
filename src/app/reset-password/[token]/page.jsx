import React from 'react'
import ResetPass from './ResetPass';

const page = ({ params }) => {
    const paramsValue = params.token;
    return <ResetPass token={paramsValue} />
}

export default page