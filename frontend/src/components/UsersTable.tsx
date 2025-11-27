import { alert } from "../utilities/alert";
import { useUsers } from "../hooks/useUsers";
import { useNavigate } from "react-router-dom";

interface Props {
  page: number;
  setPage: (page: number) => void;
}

export default function UsersTable({ page, setPage }: Props) {
  const navigate = useNavigate();
  const { data, isLoading, isError } = useUsers(page);

  if (isError) {
    alert("Failed to load users.", "error")
    return;
  }

  return (
    <div className="w-full max-w-4xl">
      <div
        className={`border border-[#E2E8F0] rounded
        ${isLoading && "min-w-[850px] min-h-[15rem] flex items-center justify-center"}`}
      >
        {
          isLoading &&
          <div className="lds-ellipsis"><div></div><div></div><div></div><div></div></div>
        }
        {
          !isLoading &&
          <table className="w-full">
            <thead className="text-gray-500 text-sm rounded-2xl">
              <tr>
                <th className="min-w-[226px] px-3 py-3 text-left">Full name</th>
                <th className="min-w-[226px] px-3 py-3 text-left">Email address</th>
                <th className="min-w-[226px] px-3 py-3 w-[392px] text-left">Address</th>
              </tr>
            </thead>
            <tbody>
              {
                data?.users.map((user) => {
                const address = [
                  user.address?.street,
                  user.address?.state,
                  user.address?.city,
                  user.address?.zipcode
                ].filter(Boolean).join(', ');

                return (
                  <tr
                    key={user.id}
                    className="border-t border-[#E2E8F0] hover:bg-gray-50 cursor-pointer"
                    onClick={() => navigate(`/users/${user.id}`)}
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        navigate(`/users/${user.id}`);
                      }
                    }}
                    role="button"
                  >
                    <td className="min-w-[226px] px-3 py-3">{user.fullName}</td>
                    <td className="min-w-[226px] px-3 py-3">{user.email}</td>
                    <td className="min-w-[226px] truncate overflow-hidden whitespace-nowrap max-w-[392px] px-3 py-3">
                      {address}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        }
      </div>

      <div className="flex justify-end mt-12 gap-2">
        <button
          disabled={page === 1}
          className="border px-3 py-1 disabled:opacity-40"
          onClick={() => setPage(page - 1)}
        >
          Prev
        </button>
        <button className="border px-3 py-1" onClick={() => setPage(page + 1)}>
          Next
        </button>
      </div>
    </div>
  );
}
