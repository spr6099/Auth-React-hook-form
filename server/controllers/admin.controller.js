export const fetchUsers = async (req, res) => {
  try {
    return res.status(200).json({ data: "fetchUsers" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server Error" });
  }
};
