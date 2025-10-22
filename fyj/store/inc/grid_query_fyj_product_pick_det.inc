var storeNumrenderTask2 = function(val, metaData, record) {
     var fyj_apply_id = record.get('fyj_product_pick__fyj_apply_id');
     var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
     var html = '<a href="#" style=\'color:#0080FF;\' '+ chgcolor +' onclick="JxUtil.showPickApply( \''+fyj_apply_id+'\')">'+ val +'</a>';
     return html;
};

   var toOrder = function (val, metaData, record) {
    var fyj_order_id = record.get('fyj_product_pick_det__fyj_pick_id');
    var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
    var html = '<a href="#" style=\'color:#0080FF;\' ' + chgcolor + ' onclick="JxUtil.toOrder( \'24\',\'' + fyj_order_id + '\')">' + val + '</a>';
    return html;
};

for (var i = 0; i < cols.length; i++) {
     if (cols[i].field.name == 'fyj_product_pick__fyj_apply_code') {
	   cols[i].col.renderer = storeNumrenderTask2;
	}else if (cols[i].field.name == 'fyj_product_pick__fyj_pick_code') {
        cols[i].col.renderer = toOrder;
    }
}

config.toolext = function (node, tbar, extItems) {
    if (node.state == '2')
        return;

    var qry = function (radio, checked) {
        if (!checked)
            return;

        var value = radio.initialConfig.value;
        node.page.src_type = value;
		var where_sql = '';
		var where_value = '';
		var where_type = '';
        if(value == '2'){
			where_sql = '';
			where_value = '';
			where_type = '';
		}
		else if(value == '1'){
			where_sql = "fyj_product_pick_det.fyj_assign_state = '1'";
			where_value = '';
			where_type = '';
		}else if(value == '0'){
			where_sql = "fyj_product_pick_det.fyj_assign_state = '0'";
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
        '-',
        {
            xtype: 'radio',
            boxLabel: '全部',
            value: '2',
            name: 'src_type',
            handler: qry,
            checked: true
        },{
            xtype: 'radio',
            boxLabel: '已分配',
            value: '1',
            name: 'src_type',
            handler: qry,
        }, 
        {
            xtype: 'radio',
            boxLabel: '未分配',
            value: '0',
            name: 'src_type',
            handler: qry
        }, 
         
        '-'
    ];
    tbar.insertButton(0, items);
     

};