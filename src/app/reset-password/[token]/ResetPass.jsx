'use client'
import React, { useEffect, useState } from 'react'
import PopUp from '@/components/PopUp';
import { PostApi } from '@/utils/ApiCall';
import { encrypt, getKey } from '@/utils/Functions';
import { IS_VALID_TOKEN, RESET } from '@/utils/Urls';
import loginStyles from '@/styles/LoginForm.module.css'
import Loader from '@/components/Loader';

const ResetPass = ({ token }) => {

    const [loading, setLoading] = useState(false);
    const [state, setState] = useState({
        newPass: '',
        newPassError: '',
        confirmPass: '',
        confirmPassError: '',
        disabled: false,
    });
    const [popup, setPopup] = useState({
        show: false,
        message: '',
        image: '',
        actions: [],
        close: null
    });

    useEffect(() => {
        const verifyToken = async () => {
            try {
                setLoading(true);
                const key = await getKey();
                if (!key) return;
                const payload = {
                    data: encrypt(token, key),
                    text: key
                }
                const response = await PostApi(IS_VALID_TOKEN, payload);
                if (response.data == null) {
                    setPopup({
                        show: true,
                        message: 'Session Ended, Please Click Here to Send Mail Again',
                        image: '/images/Alert.svg',
                        actions: [{ label: 'Send Mail', onClick: sendMailAgain }],
                        close: closePopup
                    });
                    setState({
                        newPass: '',
                        newPassError: '',
                        confirmPass: '',
                        confirmPassError: '',
                        disabled: false,
                    });
                }
            } catch (error) {
                console.error('Error While Validating Token :', error);
            } finally {
                setLoading(false);
            }
        }
        if (token) verifyToken();
    }, [token]);

    const sendMailAgain = async () => {
        try {
            setLoading(true);
            closePopup(false);
            const key = await getKey();
            if (!key) return;
            const payload = {
                data: encrypt({ token: token }, key),
                text: key
            }
            const response = await PostApi(FORGOT_PASS, payload);
            if (response.data != null) {
                setPopup({ show: true, image: 'successAnimation', message: 'Reset Link was Sent!. Please Check Your Mail', actions: [], close: () => closePopup(true) });
            }
        } catch (error) {
            console.error('Error While Sending Mail :', error);
        } finally {
            setLoading(false);
        }
    }

    const clearError = () => {
        setState(p => ({ ...p, newPassError: '', confirmPassError: '' }));
    }

    const closePopup = (reload) => {
        setPopup({ show: false, message: '', image: '', actions: [], close: null });
        if (reload) window.location.replace('/');
    }

    const validation = () => {
        const { newPass, confirmPass } = state;
        const errors = { newPassError: '', confirmPassError: '' };
        if (newPass.length < 8) {
            errors.newPassError = 'Please Enter a Valid Password';
        } else if (confirmPass.length < 8) {
            errors.confirmPassError = 'Please Enter a Valid Password';
        } else if (confirmPass !== newPass) {
            errors.confirmPassError = "Password Doesn't Match";
        }
        const isThereError = Object.values(errors).some(msg => msg !== '');
        setState(p => ({ ...p, ...errors }));
        return !isThereError;
    }

    const handleSubmitForm = async (e) => {
        e.preventDefault();
        if (!validation()) return;
        try {
            closePopup(false);
            setLoading(true);
            const key = await getKey();
            if (!key) return;
            const payload = {
                data: encrypt({ token: token, newPass: state.newPass }, key),
                text: key
            }
            const response = await PostApi(RESET, payload);
            if (response.data != null && response.data.Status == 'Success') {
                setPopup({ show: true, image: 'successAnimation', message: 'Password Changed Successfully', actions: [], close: () => closePopup(true) })
            }

        } catch (error) {
            console.error('Error While Sending Request :', error);
        } finally {
            setLoading(false);
        }
    }


    return (
        <div className='LoginContainer flex items-center justify-center h-full'>
            <form className={`${loginStyles.LoginContainer_Form} w-[310px] max-w-[350px] m-auto py-3 px-4 flex flex-col items-center text-center`}
                onSubmit={handleSubmitForm}
            >
                <img src='/images/User.jpg' className={loginStyles.logoImg} />

                <div className={`LoginContainer_Form-Password mb-2 ${loginStyles.fieldContainer}`}>
                    <label htmlFor="Password" className={loginStyles.label}>
                        New Password
                    </label>
                    <input
                        name='UserPassword'
                        type="password"
                        placeholder='Entet New Password'
                        className={`${loginStyles.textBox} focus:outline-none p-2`}
                        value={state.newPass}
                        onChange={(e) => {
                            clearError();
                            setState(p => ({ ...p, newPass: e.target.value }));
                        }}
                    />
                    {state.newPassError !== '' &&
                        <p className={loginStyles.error}>{state.newPassError}</p>
                    }
                </div>

                <div className={`LoginContainer_Form-ConfirmPassword mb-4 ${loginStyles.fieldContainer}`}>
                    <label htmlFor="ConfirmPassword" className={loginStyles.label}>
                        Confirm New Password
                    </label>
                    <input
                        name='ConfirmPassword'
                        type="password"
                        placeholder='Confirm Password'
                        className={`${loginStyles.textBox} focus:outline-none p-2`}
                        value={state.confirmPass}
                        onChange={(e) => {
                            clearError();
                            setState(p => ({ ...p, confirmPass: e.target.value }));
                        }}
                    />
                    {state.confirmPassError !== '' &&
                        <p className={loginStyles.error}>{state.confirmPassError}</p>
                    }
                </div>

                <div className={`LoginContainer_Form-Action ${loginStyles.fieldContainer}`}>
                    <button type='submit'
                        className={`${loginStyles.loginBtn} cursor-pointer rounded-lg p-2`}
                    >
                        RESET
                    </button>
                </div>
            </form>

            {loading && <Loader/>}
            <PopUp
                show={popup.show}
                onClose={popup.close}
                closeBtn={true}
                message={popup.message}
                image={popup.image}
                actions={popup.actions}
            />
        </div>
    )
}

export default ResetPass