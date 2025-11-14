import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Dashboard from './pages/dashboard';
import Messages from './pages/Messages';
import Bookmarks from './pages/Bookmarks';
import Reviews from './pages/Reviews';
import ManageJobs from './pages/ManageJobs';
import ManageCandidates from './pages/ManageCandidates';
import PostJob from './pages/PostJob';
import ManageTasks from './pages/ManageTasks';
import ManageBidders from './pages/ManageBidders';
import MyActiveBids from './pages/MyActiveBids';
import PostTask from './pages/PostTask';
import Setting from './pages/Setting';
import { useProductContext } from './context/productcontext';
import Subscribtion from './pages/Subscribtion';
import secureLocalStorage from 'react-secure-storage';
import Edit_Job from './pages/Edit_Job';
import Applied_Jobs from './pages/Applied_Jobs';
import Save_Jobs from './pages/Save_Jobs';
import Save_Candidates from './pages/Save_Candidates';


function App() {
    const { auth_data } = useProductContext();
    if(auth_data === null){
        secureLocalStorage.setItem('PreviousURL', window.location.pathname);
        // window.location.replace(`/login`);
    } else if(Object.keys(auth_data).length === 0){
        secureLocalStorage.removeItem('PreviousURL')
        return <div className='Loading' style={{height: '100vh'}}></div>
    } else{
        return (
            <>
                <BrowserRouter >
                    <Routes >
                        <Route path='/dashboard/*' element={<h1>404</h1>} />
                        <Route path='/dashboard/' element={<Dashboard />} />
                        <Route path='/dashboard/messages/' element={<Messages />} />
                        <Route path='/dashboard/bookmarks/' element={<Bookmarks />} />
                        <Route path='/dashboard/reviews/' element={<Reviews />} />
                        <Route path='/dashboard/manage-jobs/' element={<ManageJobs />} />
                        <Route path='/dashboard/manage-candidates/:id' element={<ManageCandidates />} />
                        <Route path='/dashboard/post-a-job/' element={<PostJob />} />
                        <Route path='/dashboard/edit-job-post/:id' element={<Edit_Job />} />
                        <Route path='/dashboard/manage-tasks/' element={<ManageTasks />} />
                        <Route path='/dashboard/manage-bidders/' element={<ManageBidders />} />
                        <Route path='/dashboard/my-active-bids/' element={<MyActiveBids />} />
                        <Route path='/dashboard/post-a-task/' element={<PostTask />} />
                        <Route path='/dashboard/setting/' element={<Setting />} />
                        <Route path='/dashboard/subscription/' element={<Subscribtion />} />
                        <Route path='/dashboard/applied-jobs/' element={<Applied_Jobs />} />
                        <Route path='/dashboard/save-jobs/' element={<Save_Jobs />} />
                        <Route path='/dashboard/save-candidates/' element={<Save_Candidates />} />
                    </Routes>
                </BrowserRouter>
            </>
        );
    }
}

export default App;