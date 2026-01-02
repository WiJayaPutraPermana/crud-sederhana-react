import { useEffect, useState } from "react";
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  updateDoc,
} from "firebase/firestore";
import { db } from "../lib/firebase";

export default function CrudSederhana({ collectionName }) {
  const [data, setData] = useState([]);
  const [nama, setNama] = useState("");
  const [cabang, setCabang] = useState("");
  const [editId, setEditId] = useState(null);

  const fetchData = async () => {
    const snap = await getDocs(collection(db, collectionName));
    setData(
      snap.docs.map((d) => ({ id: d.id, ...d.data() }))
    );
  };

  useEffect(() => {
    fetchData();
  }, []);

  const submitData = async () => {
    if (!nama || !cabang) return alert("Lengkapi data");

    if (editId) {
      await updateDoc(doc(db, collectionName, editId), {
        NamaRM: nama,
        Cabang: Number(cabang),
      });
    } else {
      await addDoc(collection(db, collectionName), {
        NamaRM: nama,
        Cabang: Number(cabang),
      });
    }

    setNama("");
    setCabang("");
    setEditId(null);
    fetchData();
  };

  const editData = (item) => {
    setEditId(item.id);
    setNama(item.NamaRM);
    setCabang(item.Cabang);
  };

  const deleteData = async (id) => {
    if (!confirm("Yakin hapus data?")) return;
    await deleteDoc(doc(db, collectionName, id));
    fetchData();
  };

  return (
    <div>
      <h2>{collectionName}</h2>

      <div style={{ marginBottom: 20 }}>
        <input
          placeholder="Nama RM"
          value={nama}
          onChange={(e) => setNama(e.target.value)}
        />
        <input
          type="number"
          placeholder="Cabang"
          value={cabang}
          onChange={(e) => setCabang(e.target.value)}
        />
        <button onClick={submitData}>
          {editId ? "Ubah" : "Tambah"}
        </button>
      </div>

      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>Nama RM</th>
            <th>Cabang</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item) => (
            <tr key={item.id}>
              <td>{item.NamaRM}</td>
              <td>{item.Cabang}</td>
              <td>
                <button onClick={() => editData(item)}>
                  Ubah
                </button>
                <button onClick={() => deleteData(item.id)}>
                  Hapus
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
