var toOrder = function (val, metaData, record) {
    var fyj_order_id = record.get('v_fyj_product_split__fyj_split_id');
    var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
    var html = '<a href="#" style=\'color:#0080FF;\' ' + chgcolor + ' onclick="JxUtil.toOrder( \'20\',\'' + fyj_order_id + '\')">' + val + '</a>';
    return html;
};

for (var i = 0; i < cols.length; i++) {
   if (cols[i].field.name == 'v_fyj_product_split__fyj_split_code') {
        cols[i].col.renderer = toOrder;
    }
}
config.toolext = function (node, tbar, extItems) {
    if (node.state == '1')
        return;

    var qry = function (radio, checked) {
        if (!checked)
            return;

        var value = radio.initialConfig.value;
        node.page.src_type = value;
		var where_sql = '';
		var where_value = '';
		var where_type = '';
        if(value == '0'){
			where_sql = '';
			where_value = '';
			where_type = '';
		}
		else if(value == '1'){
			where_sql = "v_fyj_product_split.type = '1'";
			where_value = '';
			where_type = '';
		}else if(value == '2'){
			where_sql = "v_fyj_product_split.type = '2'";
			where_value = '';
			where_type = '';
		}
		node.page.jxstarParam.tree_wsql = where_sql;
		node.page.jxstarParam.tree_wvalue = where_value;
		node.page.jxstarParam.tree_wtype = where_type;
		Jxstar.loadData(node.page, {
			where_sql: where_sql,
			where_value: where_value,
			where_type: where_type,
			is_query: 0
		});
    };

    var items = [
        '-', {
            xtype: 'radio',
            boxLabel: '全部',
            value: '0',
            name: 'src_type',
            handler: qry,
            checked: true
        },{
            xtype: 'radio',
            boxLabel: '父件',
            value: '1',
            name: 'src_type',
            handler: qry,
        }, 
        {
            xtype: 'radio',
            boxLabel: '子件',
            value: '2',
            name: 'src_type',
            handler: qry
        }, 
        '-'
    ];
    tbar.insertButton(0, items);
     

};