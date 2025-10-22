Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var Datafyj_assign_state = Jxstar.findComboData('fyj_assign_state');

	var cols = [
	{col:{header:'分配状态', width:86, sortable:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datafyj_assign_state
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Datafyj_assign_state[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datafyj_assign_state.length; i++) {
				if (Datafyj_assign_state[i][0] == value)
					return Datafyj_assign_state[i][1];
			}
		}}, field:{name:'fyj_product_pick_det__fyj_assign_state',type:'string'}},
	{col:{header:'仓库', width:100, sortable:true}, field:{name:'fyj_product_pick__fyj_house_name',type:'string'}},
	{col:{header:'拣货单号', width:100, sortable:true}, field:{name:'fyj_product_pick__fyj_pick_code',type:'string'}},
	{col:{header:'申请人', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_pick__fyj_sales_user',type:'string'}},
	{col:{header:'货品编码', width:100, sortable:true}, field:{name:'fyj_product_pick_det__fyj_product_code',type:'string'}},
	{col:{header:'货品名称', width:100, sortable:true}, field:{name:'fyj_product_pick_det__fyj_product_name',type:'string'}},
	{col:{header:'型号规格', width:100, sortable:true}, field:{name:'fyj_product_pick_det__fyj_product_size',type:'string'}},
	{col:{header:'规格', width:100, sortable:true}, field:{name:'fyj_product_pick_det__fyj_product_type',type:'string'}},
	{col:{header:'单位', width:100, sortable:true}, field:{name:'fyj_product_pick_det__fyj_unit',type:'string'}},
	{col:{header:'申请单号', width:100, sortable:true}, field:{name:'fyj_product_pick__fyj_apply_code',type:'string'}},
	{col:{header:'拣货数量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_product_pick_det__fyj_pick_num',type:'float'}},
	{col:{header:'库位名称', width:100, sortable:true}, field:{name:'fyj_product_pick_det__fyj_location_name',type:'string'}},
	{col:{header:'批号', width:100, sortable:true}, field:{name:'fyj_product_pick_det__fyj_batch_code',type:'string'}},
	{col:{header:'编辑人', width:100, sortable:true}, field:{name:'fyj_product_pick__fyj_edit_user',type:'string'}},
	{col:{header:'编辑部门', width:100, sortable:true}, field:{name:'fyj_product_pick__fyj_edit_dept',type:'string'}},
	{col:{header:'编辑日期', width:100, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_product_pick__fyj_edit_date',type:'date'}},
	{col:{header:'申请id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_pick__fyj_apply_id',type:'string'}},
	{col:{header:'拣货单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_pick_det__fyj_pick_id',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_pick_det__fyj_det_id',type:'string'}},
	{col:{header:'编辑人id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_pick__fyj_edit_userid',type:'string'}},
	{col:{header:'编辑部门id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_pick__fyj_edit_deptid',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'query_fyj_product_pick_det'
	};
	
	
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
		
	return new Jxstar.GridNode(config);
}