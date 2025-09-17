import { useEffect, useState } from "react";

import { getdata } from "../api/api";
import { deletedata } from "../api/api";
import { postdata } from "../api/api";
import { updateapidata } from "../api/api";

export const Main = () => {
  const [data, setdata] = useState([]);
  const [val, setval] = useState({
    id: "",
    title: "",
    body: "",
  });

  const updatedata = (item) => {
    setval({
      id: item.id,
      title: item.title,
      body: item.body,
    });
  };

const isEmpty = val.id !== "";


  const apidata = async () => {
    const res = await getdata();

    setdata(res.data);
  };

  useEffect(() => {
    apidata();
  }, []);

  const getNextId = () => {
    if (data.length === 0) return 1;
    const ids = data.map((item) => item.id);
    return Math.max(...ids) + 1;
  };

  const getinputdata = (e) => {
    const name = e.target.name;
    const value = e.target.value;

    setval((prev) => {
      return {
        ...prev,
        [name]: value,
      };
    });
  };

  // const senddata = ( async ()=>{
  // const res = await postdata(val);
  // if(res.status === 201 ){
  // setdata([...data,res.data])
  // setval({
  //   title: '',
  //   body: ''
  // })
  // }

  // })

  const senddata = async () => {
    const tempId = getNextId();

    const newItem = {
      id: tempId,
      title: val.title,
      body: val.body,
    };

    const res = await postdata(newItem);

    // Ignore res.data, kyunki dummy API fake response degi
    setdata([...data, newItem]);

    setval({
      title: "",
      body: "",
    });
  };

  const formsubmit = (e) => {
    e.preventDefault();
    const action = e.nativeEvent.submitter.value;
    if(action === "Add"){
senddata();
    }else{
      editdata()
    }
    
  };



const editdata = async () => {
  const res = await updateapidata(val.id, val);

  setdata((prev) => 
    prev.map((e) => 
      e.id === res.data.id ? res.data : e
    )
  );

  setval({
    id: "",
    title: "",
    body: "",
  });
};

  const deletepostdata = async (id) => {
    try {
      const res = await deletedata(id);
      if (res.status === 200) {
        const newupdateddata = data.filter((e) => {
          return e.id !== id;
        });
        setdata(newupdateddata);
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <form
        className="max-w-[100%] mx-auto  flex flex-row space-x-4  justify-center"
        onSubmit={formsubmit}
      >
        <input
          className="min-w-[100px] bg-white placeholder:text-slate-400 text-slate-700 text-sm border border-slate-200 rounded-md px-3 py-2 transition duration-300 ease focus:outline-none focus:border-indigo-500 hover:border-indigo-300 shadow-sm focus:shadow"
          placeholder="Title..."
          name="title"
          id="title"
          onChange={getinputdata}
          value={val.title}
        />

        <input
          className="min-w-[100px] bg-white placeholder:text-slate-400 text-slate-700 text-sm border border-slate-200 rounded-md px-3 py-2 transition duration-300 ease focus:outline-none focus:border-indigo-500 hover:border-indigo-300 shadow-sm focus:shadow"
          placeholder="Body..."
          name="body"
          id="body"
          onChange={getinputdata}
          value={val.body}
        />

        <button
          className="rounded-md border border-slate-300 py-2 px-4 text-center text-sm transition-all shadow-sm hover:shadow-lg text-slate-600 hover:text-white hover:bg-slate-800 hover:border-slate-800 focus:text-white focus:bg-slate-800 focus:border-slate-800 active:border-slate-800 active:text-white active:bg-slate-800 disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
          type="submit" value={isEmpty ? "Edit" : "Add"}
        >
          {isEmpty ? "Edit" : "Add"}
        </button>
      </form>

      <ol className="mt-6 max-w-5xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-4">
        {data.map((item,index) => (
          <li
            key={item.id}
            className="p-2  hover:bg-gray-200 hover:scale-105 duration-300 border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-all "
          >
            <h2 className="text-[12px] font-semibold text-gray-800 mb-1 text-left">
              {index + 1}.
            </h2>
            <h2 className="text-[12px]  text-black mb-1 text-left">
              {item.title}
            </h2>
            <p className="text-gray-600 text-[10px] text-left">{item.body}</p>

            <div className="flex justify-end space-x-2">
              <button
                className="rounded-md border border-slate-300 py-1 px-2 text-center text-[12px] transition-all shadow-sm hover:shadow-lg text-slate-600 hover:text-white hover:bg-blue-800 hover:border-blue-800 focus:text-white focus:bg-blue-800 focus:border-blue-800 active:border-slate-800 active:text-white active:bg-blue-800 disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
                type="button"
                onClick={() => updatedata(item)}
              >
                Edit
              </button>

              <button
                className="rounded-md border border-slate-300 py-1 px-2 text-center text-[12px] transition-all shadow-sm hover:shadow-lg text-slate-600 hover:text-white hover:bg-red-800 hover:border-red-800 focus:text-white focus:bg-red-800 focus:border-red-800 active:border-slate-800 active:text-white active:bg-red-800 disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
                type="button"
                onClick={() => deletepostdata(item.id)}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
};
