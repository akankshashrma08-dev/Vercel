
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "./useAuthStore";
import { useNotesStore } from "./useNotesStore";
import { toast } from "react-toastify";
import { Notes } from "./Notes";

export function App() {
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.signOut);
  const clearNotes = useNotesStore((s) => s.clearNotes);

  const navigate = useNavigate();

  const displayName =
    user?.user_metadata?.name ?? user?.email ?? "";

  async function handleLogout() {
    const result = await logout();

    if (result.success) {
      clearNotes();
      toast.success("Signed Out successfully");
      navigate("/");
    } else {
      toast.error(result.message);
    }
  }

  return (
    <div className="hf fy" style={{ gap: "0px" }}>
      <header className="h5 bg50 fxc jsb p2">
        <div>Logo</div>

        <div className="fxc jsb">
          {displayName}
          <button onClick={handleLogout}>Logout</button>
        </div>
      </header>

      <section>
        <Notes />
      </section>
    </div>
  );
}
