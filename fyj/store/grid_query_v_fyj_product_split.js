Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var Datafyj_split_type = Jxstar.findComboData('fyj_split_type');

	var cols = [
	{col:{header:'类型', width:100, sortable:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datafyj_split_type
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Datafyj_split_type[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datafyj_split_type.length; i++) {
				if (Datafyj_split_type[i][0] == value)
					return Datafyj_split_type[i][1];
			}
		}}, field:{name:'v_fyj_product_split__type',type:'string'}},
	{col:{header:'仓库', width:100, sortable:true}, field:{name:'v_fyj_product_split__fyj_house_name',type:'string'}},
	{col:{header:'经手人', width:100, sortable:true}, field:{name:'v_fyj_product_split__fyj_sales_user',type:'string'}},
	{col:{header:'单号', width:131, sortable:true}, field:{name:'v_fyj_product_split__fyj_split_code',type:'string'}},
	{col:{header:'货品编码', width:100, sortable:true}, field:{name:'v_fyj_product_split__fyj_product_code',type:'string'}},
	{col:{header:'货品名称', width:100, sortable:true}, field:{name:'v_fyj_product_split__fyj_product_name',type:'string'}},
	{col:{header:'型号规格', width:100, sortable:true}, field:{name:'v_fyj_product_split__fyj_product_size',type:'string'}},
	{col:{header:'规格', width:100, sortable:true}, field:{name:'v_fyj_product_split__fyj_product_type',type:'string'}},
	{col:{header:'单位', width:100, sortable:true}, field:{name:'v_fyj_product_split__fyj_unit',type:'string'}},
	{col:{header:'数量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'v_fyj_product_split__fyj_out_nume',type:'float'}},
	{col:{header:'单价', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'v_fyj_product_split__fyj_price',type:'float'}},
	{col:{header:'金额', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'v_fyj_product_split__fyj_money',type:'float'}},
	{col:{header:'库位名称', width:100, sortable:true}, field:{name:'v_fyj_product_split__fyj_location_name',type:'string'}},
	{col:{header:'批号', width:100, sortable:true}, field:{name:'v_fyj_product_split__fyj_batch_code',type:'string'}},
	{col:{header:'备注', width:100, sortable:true}, field:{name:'v_fyj_product_split__fyj_det_memo',type:'string'}},
	{col:{header:'编辑人', width:100, sortable:true}, field:{name:'v_fyj_product_split__fyj_edit_user',type:'string'}},
	{col:{header:'编辑部门', width:100, sortable:true}, field:{name:'v_fyj_product_split__fyj_edit_dept',type:'string'}},
	{col:{header:'编辑日期', width:100, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'v_fyj_product_split__fyj_edit_date',type:'date'}},
	{col:{header:'组装拆卸单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_fyj_product_split__fyj_split_id',type:'string'}},
	{col:{header:'主键id', width:100, sortable:true, hidden:true}, field:{name:'v_fyj_product_split__fyj_det_id',type:'string'}},
	{col:{header:'编辑部门id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_fyj_product_split__fyj_edit_deptid',type:'string'}},
	{col:{header:'编辑人id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_fyj_product_split__fyj_edit_userid',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'query_v_fyj_product_split'
	};
	
	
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
		
	return new Jxstar.GridNode(config);
}