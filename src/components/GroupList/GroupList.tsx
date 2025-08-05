import { useState } from "react";
import './GroupList.css'
import styled from 'styled-components'

const List = styled.ul`
  list-style : none;
  padding: 0;
`
interface aProps {
  active : boolean
}
const ListItem = styled.li<aProps>`
  padding : 5px 0 ;
  background : ${ props => props.active ? 'blue' : 'none'}
`

interface Props {
  heading: string;
  items: string[];
  onSelect: (items: string) => void;
}

function GroupList({ heading, items, onSelect }: Props) {
  const [selectItem, setSelected] = useState(0);
  return (
    <>
      <h1>{heading}</h1>
      <List>
        {items.map((City, index) => (
          <ListItem
            active={index === selectItem}
            key={index}
            onClick={() => {
              setSelected(index);
            }}
          >
            {City}
          </ListItem>
        ))}
      </List>
    </>
  );
}

export default GroupList;
