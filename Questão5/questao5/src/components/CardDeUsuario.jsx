import React from 'react';

function CardDeUsuario({ nome, email, avatarURL }) {
  return (
    <div className={styles.card}>
      <img src={avatarURL} alt={`Avatar de ${nome}`} className={styles.avatar} />
      <h3>{nome}</h3>
      <p>{email}</p>
    </div>
  );
}

export default CardDeUsuario;
