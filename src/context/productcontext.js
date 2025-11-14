import axios from "axios";
import { createContext, useContext, useEffect, useReducer, useState } from "react";
import reducer from "../reducer/ProductReducer"
import secureLocalStorage from "react-secure-storage";
import { io } from 'socket.io-client';

const AppContext = createContext();

const initailState = {
    auth_data: {},
    pricing: null,
    subscription: null,
    jobs: null,
    jobs_applied: null,
    new_jobs: null,
    notification: null,
    msg_notify: 0,
    credits: null,
    jobs_save: null,
    records: null,
}

const AppProvider = ({ children }) => {
    const [state, dispatch] = useReducer(reducer, initailState);

    const AuthData = () => {
        dispatch({ type: "IS_LOADING_AUTH" })
        try {
            let auth;
            if (secureLocalStorage.getItem('login_data') === null) {
                auth = null
            } else {
                auth = JSON.parse(secureLocalStorage.getItem('login_data'));
            }
            dispatch({ type: "AUTH", payload: auth });
        } catch (error) {
            dispatch({ type: "IS_ERROR_AUTH" })
        }
    }

    const setAuthData = (authData) => {
        try {
            dispatch({ type: "AUTH", payload: authData });
        } catch (error) {
            console.error('Error setting auth data:', error);
        }
    }

    const Get_Not = async (url) => {
        dispatch({ type: "IS_LOADING_CAT" })
        try {
            const res = await axios.post('https://works.demo-customproject.com:4002/get_notification', { user_id: JSON.parse(secureLocalStorage.getItem('login_data')).id }, { headers: { 'Auth': secureLocalStorage.getItem('accessToken') } });
            const notification = await res.data;
            dispatch({ type: "NOTIFICATION", payload: notification });
        } catch (error) {
            dispatch({ type: "IS_ERROR_CAT" })
        }
    }

    const getPricing = async (url) => {
        dispatch({ type: "IS_LOADING_CAT" })
        try {
            const res = await axios.get(url);
            const pricing = await res.data;
            dispatch({ type: "PRICING", payload: pricing });
        } catch (error) {
            dispatch({ type: "IS_ERROR_CAT" })
        }
    }
    const checkSubscrUser = async (url) => {
        dispatch({ type: "IS_LOADING_CAT" })
        try {
            const res = await axios.post(url, { email: JSON.parse(secureLocalStorage.getItem('login_data')).email }, { headers: { 'Auth': secureLocalStorage.getItem('accessToken') } });
            const subscription = await res.data;
            dispatch({ type: "SUBSCRIPTION", payload: subscription });
        } catch (error) {
            dispatch({ type: "IS_ERROR_CAT" })
        }
    }

    const getJobs = async (url) => {
        dispatch({ type: "IS_LOADING_CAT" })
        try {
            const res = await axios.post(url, { id: JSON.parse(secureLocalStorage.getItem('login_data')).id }, { headers: { 'Auth': secureLocalStorage.getItem('accessToken') } });
            const jobs = await res.data;
            dispatch({ type: "JOBS", payload: jobs });
        } catch (error) {
            dispatch({ type: "IS_ERROR_CAT" })
        }
    }

    const getAppliedJobs = async (url) => {
        dispatch({ type: "IS_LOADING_CAT" })
        try {
            const res = await axios.post(url, { id: JSON.parse(secureLocalStorage.getItem('login_data')).id }, { headers: { 'Auth': secureLocalStorage.getItem('accessToken') } });
            const jobs_applied = await res.data;
            dispatch({ type: "JOBS_APPLIED", payload: jobs_applied });
        } catch (error) {
            dispatch({ type: "IS_ERROR_CAT" })
        }
    }


    const getSaveJobs = async (url) => {
        dispatch({ type: "IS_LOADING_CAT" })
        try {
            const res = await axios.post(url, { user_id: JSON.parse(secureLocalStorage.getItem('login_data')).id }, { headers: { 'Auth': secureLocalStorage.getItem('accessToken') } });
            const jobs_save = await res.data;
            dispatch({ type: "JOBS_SAVE", payload: jobs_save });
        } catch (error) {
            dispatch({ type: "IS_ERROR_CAT" })
        }
    }
    // apply-record
    const Apply_Record = async (url) => {
        dispatch({ type: "IS_LOADING_CAT" })
        try {
            const res = await axios.post(url, { user_id: JSON.parse(secureLocalStorage.getItem('login_data')).id }, { headers: { 'Auth': secureLocalStorage.getItem('accessToken') } });
            const records = await res.data;
            dispatch({ type: "APPLY_RECORD", payload: records });
        } catch (error) {
            dispatch({ type: "IS_ERROR_CAT" })
        }
    }

    const Not_Readed = async (id) => {
        dispatch({ type: "IS_LOADING_CAT" })
        try {
            const url = "https://works.demo-customproject.com:4002/notify-read";
            const res = await axios.post(url, { user_id: JSON.parse(secureLocalStorage.getItem('login_data')).id, id: id, }, { headers: { 'Auth': secureLocalStorage.getItem('accessToken') } });
            const notification = await res.data;
            dispatch({ type: "NOTIFICATION", payload: notification });
        } catch (error) {
            dispatch({ type: "IS_ERROR_CAT" })
        }   
    }


    const refreshContext = () => {
        getSaveJobs('https://works.demo-customproject.com:4002/getSaveJobs/');
        getJobs('https://works.demo-customproject.com:4002/get-all-jobs-comp/');
        Get_Credits('https://works.demo-customproject.com:4002/get_credits');
    }

    const Get_Credits = async(url) => {
        dispatch({ type: "IS_LOADING_CAT" })
        try {
            const res = await axios.post(url, { id: JSON.parse(secureLocalStorage.getItem('login_data')).id }, { headers: { 'Auth': secureLocalStorage.getItem('accessToken') } });
            const crd = await res.data;
            dispatch({ type: "CREDITS", payload: crd });
        } catch (error) {
            dispatch({ type: "IS_ERROR_CAT" })
        }
    }

    const Msg_Count = (count) => {
        dispatch({ type: "IS_LOADING_CAT" })
        try {
            dispatch({ type: "MESSAGE_COUNT", payload: count });
        } catch (error) {
            dispatch({ type: "IS_ERROR_CAT" })
        } 
    }

    // const GetNewJobs = async () => {
    //     dispatch({ type: "IS_LOADING_CAT" })
    //     try {
    //         const res = await axios.get(`https://works.demo-customproject.com:4002/get-new-job/${JSON.parse(secureLocalStorage.getItem('login_data')).id}`, { headers: { 'Auth': secureLocalStorage.getItem('accessToken') } });
    //         const new_jobs = await res.data;
    //         dispatch({ type: "NEW_JOBS", payload: new_jobs });
    //     } catch (error) {
    //         dispatch({ type: "IS_ERROR_CAT" })
    //     }
    // }
    const [socket, setSocket] = useState();

    useEffect(() => {
        AuthData();
        getPricing('https://works.demo-customproject.com:4002/get-pricing/');
        checkSubscrUser('https://works.demo-customproject.com:4002/check-subscription');
        if(JSON.parse(secureLocalStorage.getItem('login_data'))?.role == 2){
            getJobs('https://works.demo-customproject.com:4002/get-all-jobs-comp/');
            Apply_Record('https://works.demo-customproject.com:4002/apply-record-employer/')
        }else{
            getAppliedJobs('https://works.demo-customproject.com:4002/get-all-jobs-apllied/');
            Apply_Record('https://works.demo-customproject.com:4002/apply-record-candidate/')
        }

        getSaveJobs('https://works.demo-customproject.com:4002/getSaveJobs/');

        Get_Credits('https://works.demo-customproject.com:4002/get_credits');
        Get_Not();

        const sockets = io('https://works.demo-customproject.com:4003/');
        setSocket(sockets)
        sockets.emit('AddOnlineUsers', JSON.parse(secureLocalStorage.getItem('login_data'))?.id);


    }, [])


    return <AppContext.Provider value={{ ...state, refreshContext, socket, Not_Readed, Msg_Count, Get_Not, setAuthData, AuthData }} > {children}</AppContext.Provider>
};

const useProductContext = () => {
    return useContext(AppContext);
}
export { AppProvider, AppContext, useProductContext };