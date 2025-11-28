const useAvatar = () => {
  const getAvatar = (sender) => {
    if (sender === "bot") {
      return "https://cdn-icons-png.flaticon.com/512/4712/4712027.png"; // bot image
    } else {
      return "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"; // your image
    }
  };

  return { getAvatar };
};

export default useAvatar;
