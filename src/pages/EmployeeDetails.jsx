import React, { useState, useEffect } from 'react';
import { useSelector } from "react-redux";
import { Building2, Home, PlusSquare } from "lucide-react"; // icons
import { useNavigate } from "react-router-dom";
import axios from 'axios';

// Types
// type EmployeeStoreType = {
//   fullName?: string;
//   employeeId?: string;
//   department?: string;
//   position?: string;
//   email?: string;
//   phone?: string;
// };

// type HomeItem = {
//   id: string;
//   name: string;
//   rooms: string[];
//   customer: string;
//   email: string;
//   rawFlatConfig?: any;
// };

const EmployeeDetails = () => {
  const employee = useSelector((state) => state.employee?.data ?? {});
  
  // typed selector for employee data from store
const employeeFromStore = useSelector(
    (state) => state.employee?.data ?? null
  );

  const navigate = useNavigate(); 
  // Mock homes data (replace with Redux/Server later)
  //  const { user } = useSelector((state: RootState) => state.auth);
    const user = useSelector(
    (state) => state.auth.user
  );
   const [email, setEmail] = useState(user?.email || "");
     const { data: profile } = useSelector((state) => state.profile);

    // UI state
  const [homes, setHomes] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);



  // Employee header info (from employee_data.php)
 const [employeeData, setEmployeeData] = useState({
    fullName: "",
    employeeId: "",
    department: "",
    position: "",
    email: "",
    phone: ""
  });

       
    useEffect(() => {
      if (user?.email) {
        setEmail(user.email);
        if (profile?.isProfileComplete) {
          // navigate('/house-configuration', { replace: true });
         
        }
      }
    }, [user?.email]);

    useEffect(() => {

    let mounted = true;

    const loadProfile = async () => {
          if (!email) {
        console.warn("EmployeeDetails: no email available for fetch");
        return;
      }

      setLoading(true);
      setError(null);
       try {
          //const profile = formData; 
          // Fetch saved profile data from the backend API
          // const response = await axios.get(
          //   `/i-switch/configurator/user_data.php?email=${encodeURIComponent(email.trim())}`
          // );

          // const response1 = await axios.get(
          //   `/configurator/user_data.php?email=${encodeURIComponent(email.trim())}`
          // );

          const emailTrim = email.trim();
        const userUrl = `${import.meta.env.VITE_APP_API_URL}/configurator/user_data.php?email=${encodeURIComponent(email.trim())}`;
        const employeeUrl = `${import.meta.env.VITE_APP_API_URL}/configurator/employee_data.php?email=${encodeURIComponent(email.trim())}`;

        console.log("EmployeeDetails: fetching", { userUrl, employeeUrl });

        // Fetch both endpoints in parallel
        const [userRespResult, empRespResult] = await Promise.allSettled([
          axios.get(userUrl),
          axios.get(employeeUrl)
        ]);
               // --- Process employee response ---
        if (empRespResult.status === "fulfilled" && empRespResult.value?.data) {
          const emp = empRespResult.value.data;
          console.log("EmployeeDetails: employee API data:", emp);

          // Normalize shapes: support direct fields or nested Reg object
          const normalized = {
            fullName: emp.fullName ?? emp.username ?? emp.Reg?.username ?? employeeFromStore?.fullName ?? "",
            employeeId: emp.employeeId ?? emp.Reg?.employee_id ?? employeeFromStore?.employeeId ?? "",
            department: emp.department ?? emp.Reg?.department ?? employeeFromStore?.department ?? "",
            position: emp.position ?? emp.Reg?.position ?? employeeFromStore?.position ?? "",
            email: emp.email ?? emp.Reg?.email ?? emailTrim,
            phone: emp.phone ?? emp.Reg?.phone ?? employeeFromStore?.phone ?? "",
          };

          if (mounted) setEmployeeData(normalized);
        } else {
          console.warn("EmployeeDetails: employee API failed or returned no data", empRespResult);
          // fallback to any store employee or auth email
          if (mounted) {
            setEmployeeData(prev => ({
              ...prev,
              email: emailTrim,
              fullName: prev.fullName || employeeFromStore?.fullName || ""
            }));
          }
        }
        
 const builtHomes= [];
        if (userRespResult.status === "fulfilled" && userRespResult.value?.data) {
          const data = userRespResult.value.data;
          console.log("EmployeeDetails: user_data API raw response:", data);

          // Case: single user object with Reg and flat_configs
          if (data && typeof data === "object" && data.Reg) {
            const reg = data.Reg;
            const flatConfigs = data.flat_configs ?? [];
            flatConfigs.forEach((fc, idx) => {
              builtHomes.push({
                id: `h${idx + 1}`,
                name: reg.houseType ?? `Home ${idx + 1}`,
                rooms: (fc.FlatData || []).map((r) => r.location),
                customer: reg.username ?? "Customer",
                email: reg.email ?? emailTrim,
                rawFlatConfig: fc
              });
            });
          } else {
            // Case: response is map of emails -> user objects
            Object.keys(data || {}).forEach((userKey) => {
              const userObj = data[userKey];
              if (!userObj) return;
              const reg = userObj.Reg ?? null;
              const flatConfigs = userObj.flat_configs ?? [];
              flatConfigs.forEach((fc, idx) => {
                builtHomes.push({
                  id: `h${idx + 1}_${userKey}`,
                  name: reg?.houseType ?? `Home ${idx + 1}`,
                  rooms: (fc.FlatData || []).map((r) => r.location),
                  customer: reg?.username ?? userKey,
                  email: reg?.email ?? userKey,
                  rawFlatConfig: fc
                });
              });
            });
          }
        } else {
          console.warn("EmployeeDetails: user_data API failed or returned no data", userRespResult);
        }

        if (mounted) {
          setHomes(builtHomes);
          console.log("EmployeeDetails: parsed homes:", builtHomes);
        }
      } catch (err) {
        console.error("EmployeeDetails: unexpected fetch error", err);
        if (mounted) setError(err?.message ?? "Failed to load data");
      } finally {
        if (mounted) setLoading(false);
      }
    };

    loadProfile();

    return () => {
      mounted = false;
    };
  }, [email, employeeFromStore]);

  return (
    <div className="min-h-screen bg-gray-950 text-white flex flex-col items-center p-6">
      {/* Employee Info */}
      <div className="w-full max-w-4xl bg-gradient-to-br from-blue-600 to-white-600 p-6 rounded-2xl shadow-xl text-center mb-10">
        <h1 className="text-3xl font-bold mb-2">
          Employee: {employeeData.fullName || employeeFromStore?.fullName || ""}
        </h1>
        <p className="text-gray-200">ID: {employeeData.employeeId || employeeFromStore?.employeeId || ""}</p>
        <p className="text-gray-200">Email: {employeeData.email || employeeFromStore?.email || email || ""}</p>
        <p className="text-gray-200">Department: {employeeData.department || employeeFromStore?.department || ""}</p>
        <p className="text-gray-200">Position: {employeeData.position || employeeFromStore?.position || ""}</p>
        <p className="text-gray-200">Phone: {employeeData.phone || employeeFromStore?.phone || ""}</p>
      </div>

      {/* Homes Section */}
      <div className="w-full max-w-5xl">
        <h2 className="text-2xl font-semibold text-center mb-6">
          Homes Configured {loading ? "()" : `(${homes.length})`}
        </h2>

        {error && <div className="text-center text-red-400 mb-4">Error: {error}</div>}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {homes.map((home) => (
            <div
              key={home.id}
              className="bg-gray-800 p-6 rounded-xl shadow-lg flex flex-col items-center hover:scale-105 transition-transform"
            >
              <div className="mb-4 text-indigo-400">
                <Home size={48} />
              </div>
              <h3 className="text-xl font-bold">{home.name}</h3>
              <p className="mt-2 text-gray-300">
                <span className="font-semibold">Customer:</span> {home.customer}
              </p>
              <p className="mt-1 text-gray-300 text-center">
                <span className="font-semibold">Rooms:</span> {home.rooms?.length ? home.rooms.join(", ") : "—"}
              </p>

              <div className="flex gap-3 mt-4">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    console.log("EmployeeDetails: clicked +Add Room", { home });
                    console.log("home.email:", home.email);
                    navigate("/house-configuration", {
                      state: { selectedEmail: home.email, selectedHomeId: home.id, houseType: home.name },
                    });
                  }}
                  className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg font-medium shadow-md"
                >
                  + Add Room
                </button>
                <button
                  onClick={() => navigate("/house-configuration", {
                    state: { selectedEmail: home.email, selectedHomeId: home.id, houseType: home.name },
                  })}
                  className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg font-medium shadow-md"
                >
                  + Add Switchboard
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Add Home button */}
        <div className="flex justify-center mt-8">
          <button
            //  onClick={() => navigate("/landing", { state: { signupAsUser: true } })}
            // onClick={() => navigate("/landing")}

             onClick={(e) => {
                  e.stopPropagation();
                  // navigate to landing, telling landing/auth flow to open signup as user,
                  // and pass the customer's email so the modal can prefill it & fetch refId
                   const emailToSend = user?.email ?? "";
                  console.log("Add Home → emailToSend:", emailToSend);
                  navigate("/landing", {
                    state: {
                      signupAsUser: true,
                      email:user?.email ?? ""
                    }
                  });
                }}
            className="bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 px-6 py-3 rounded-xl flex items-center gap-2 font-semibold text-black shadow-lg"
          >
            <PlusSquare size={22} /> Add Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default EmployeeDetails;