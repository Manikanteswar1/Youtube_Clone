import './App.css';
import Body from './components/body';
import Head from './components/Head';
import {Provider} from "react-redux";
import store from './utils/Store';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Maincontainer from './components/maincontainer';
import { WatchPage } from './components/WatchPage';

const appRouter = createBrowserRouter([{
  path: '/',
  element: <Body/>,
  children: [
    {
      path: '/',
      element: <Maincontainer/>
    },
    {
      path: 'watch',
      element:<WatchPage/>
    },
  ],
},
]);
function App() {
  return (
    <Provider store={store}>
    <div>
      <Head/>
      <RouterProvider router={appRouter} />
    </div>
    </Provider>
  );
}

export default App;
