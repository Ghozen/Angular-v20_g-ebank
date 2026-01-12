export function en3(ss?: any): string {
     let s:string=String(ss)
    if (!s || s === "null"||s==="undefined") return "";
    if (s.length <= 3) return s;

    let r: string = "";
    let av: string = s.replace(".0", "");
    let ap: string;

    while (av.length >= 3) {
        ap = av.substring(av.length - 3);
        av = av.substring(0, av.length - 3);
        r = ap + " " + r;
    }

    if (av !== "") r = av + " " + r;
    if (r.startsWith(" ")) return r.substring(1);

    return r;
}

export function token():string{
    return '864df004-2281-4c64-9617-454c4bba6e46'
}

export interface head  {
    libelle: string,
    colone: string,
    value: string,
    type: string,
    condition: 'LIKE'|'=',
    slug: string,
    sort: string,
    action: '='
}
