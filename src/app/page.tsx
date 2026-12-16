import { Container } from "@/components/Container";
import PostsList from "@/components/PostsList";
import SpinLoader from "@/components/SpinLoader";
import { Suspense } from "react";

export default function HomePage() {
  return (
    <Container>
      <header>
        <h1 className="text-6xl font-bold text-center py-8">Aqui é a HEADER</h1>

        <p className="text-justify">
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Maxime
          corporis atque hic, architecto nesciunt culpa eum possimus, quos
          facere, dicta voluptate sit perferendis! Odit cumque architecto, iste
          rem earum expedita blanditiis vitae obcaecati alias maxime a facilis!
          Fugit officia, suscipit sequi at corrupti facilis ullam quisquam illum
          mollitia tempore sint consequuntur placeat, maxime commodi error
          nostrum odit velit tenetur totam minus. Distinctio beatae adipisci
          quisquam molestias sunt eius, provident omnis tempora. Recusandae amet
          iure vero labore incidunt nisi ad ratione, repudiandae quidem rem
          magni, quia, quasi error. Nulla ea exercitationem libero dolorem nihil
          ex incidunt iusto cum veniam, error cupiditate iure enim dicta amet
          suscipit. Delectus ullam possimus numquam voluptates deserunt, cum
          veritatis quisquam eveniet assumenda architecto illum error nisi
          maiores vel officia optio repudiandae aperiam iste, aliquam autem, est
          quasi nemo. Vitae dolores quas voluptate laudantium repudiandae eaque,
          numquam dolorem molestias similique. Natus quisquam vel eligendi
          mollitia modi repellendus dolor, beatae ducimus praesentium ratione
          nobis obcaecati doloremque quasi vero quae quo atque commodi eaque!
          Voluptates facere pariatur quasi accusantium aspernatur expedita
          minima, tempore, id adipisci autem doloribus ut voluptatibus!
          Quibusdam quam voluptate inventore. Ipsum, dicta voluptatibus.
          Suscipit earum voluptatem minima officiis at quibusdam iure,
          laudantium culpa maxime cum, debitis soluta necessitatibus ipsum
          praesentium nihil. Quas ullam deleniti dolorem officia optio ipsam
          alias ducimus, quisquam consequuntur voluptates? Accusantium, totam
          deserunt repellat dolorum saepe illum dignissimos sunt id hic porro
          ullam delectus expedita sint ex explicabo architecto assumenda quis
          cumque maxime doloribus corporis corrupti optio velit omnis. Cumque
          aperiam ducimus quisquam necessitatibus deserunt consequuntur iure
          voluptas, beatae voluptatibus magni eaque debitis ea non ad molestiae
          excepturi totam quam, sed eum veritatis? Rerum labore voluptatibus
          aperiam. Inventore error facilis ab ullam, perferendis quidem eaque
          vitae nisi architecto harum provident ut molestiae adipisci.
          Voluptatum distinctio omnis alias natus magni! Deleniti cumque,
          tempore placeat quas perferendis reiciendis velit sed iure voluptatem
          nihil fuga facilis sunt et illo aliquam! Modi iste sed beatae
          obcaecati? At eum ea sed, odio eos officiis? Quo hic amet molestias
          nobis consequuntur laboriosam excepturi laborum asperiores consequatur
          neque nam, quaerat eum nisi ad cupiditate quisquam. Voluptatem ea
          fugit perferendis ratione eius odio architecto consectetur eos,
          laborum, aliquid nesciunt explicabo quas reprehenderit? Illum rerum
          cupiditate iusto ipsam provident amet, blanditiis quia dignissimos
          quis dolor? Deleniti, quas. In quo quam repellendus esse eaque,
          voluptatem sint repudiandae animi adipisci ipsa earum minima, ab
          voluptas, ex cumque omnis qui laboriosam iusto ipsum recusandae
          explicabo?
        </p>
      </header>

      <Suspense fallback={<SpinLoader />}>
        <PostsList />
      </Suspense>

      <footer>
        <h1 className="text-6xl font-bold text-center py-8">Footer</h1>
      </footer>
    </Container>
  );
}
