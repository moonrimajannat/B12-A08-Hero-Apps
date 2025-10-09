import React from "react";
import { useLoaderData, useParams } from "react-router-dom"; // ✅ correct import

const AppDetails = () => {
  const { id } = useParams();
  const data = useLoaderData();

  const appId=parseInt(id);
  const singleApp = data.find((app) => app.appId === (appId));
  const {appName , image} = singleApp;
  console.log(singleApp);

  return (
    <div className='border-2 w-2/3 mx-auto'>
       <img className='w-48'src="{image}" alt="" />
       <h5>{appName}</h5>
    </div>
  );
};

export default AppDetails;
