export default function dateTime(data) {
        const dataHoje = new Date(data).toLocaleDateString("Pt-br",{
           math: ("long")
        })  

        return dataHoje
}