import { createSignal, For, onMount } from "solid-js"
import { getAppointments } from "../../server/func/appointment.ts"
import type { Appointment } from "../../server/domain/appointment.ts"
import { table, list } from "../../styled-system/recipes/"
import { css } from "../../styled-system/css/"

type Props = {
  patientId: string
  select: (app: Appointment)=>void
}

export function History(props: Props) {
  const [apps, setApps] = createSignal<Appointment[]>([]);

  function handleClick(id: string){
    const app = apps().filter((r) => r.id === id);
    if(app && app.length > 0){
      props.select(app[0]);
    }
  }

  onMount(() => {
    getAppointments({ data: { patientId: props.patientId } }).then(res => {
      setApps(res);
    }).catch(e => {
      alert(`紹介データの取得に失敗しました。\n\n(${e.message})`);
    });
  });

  const width = "40rem";

  return (
    <div class={css({
      position: "fixed",
      top: "10rem",
      left: `calc(100vw - ${width})`,
      minWidth: width,
      backgroundColor: "white",
      border: "1px solid black",
      boxShadow: "5px 5px 5px rgb(56, 56, 56)",
      zIndex: "50"
    })}>
      <table class={ table({ size: "full" }) }>
        <thead>
          <tr>
            <th>　</th><th>日付</th><th>施設</th><th>科</th><th>医師</th>
          </tr>
        </thead>
        <tbody>
          <For each={apps()}>{(app)=>
            <tr onClick={() => handleClick(app.id)}>
              <td>←</td>
              <td class={ list({ size: "rem10" }) }>{app.date}</td>
              <td><div>{app.facility.id}:{app.facility.name}</div></td>
              <td>{app.department.name}</td>
              <td>{app.dr.name}</td>
            </tr>
          }</For>
        </tbody>
      </table>
    </div>
  );
}