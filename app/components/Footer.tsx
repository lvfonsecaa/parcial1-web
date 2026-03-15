import { getDictionary } from "../[lang]/dictionaries";

export default async function Footer({
  lang,
}: {
  lang: string;
}) {
  const dict = await getDictionary(lang);

  return (
    <footer className="fixed bottom-0 w-full bg-[#BBCCBB]">
      <div className="mx-auto flex max-w-7xl items-center justify-between p-2">
        <p className="font-semibold">
          {dict.footer.rights}
        </p>

        <p className="font-semibold">
          {dict.footer.developed} ISIS3710
        </p>
      </div>
    </footer>
  );
}