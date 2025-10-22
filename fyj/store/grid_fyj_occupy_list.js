Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var Datafyj_occ_order_type = Jxstar.findComboData('fyj_occ_order_type');

	var cols = [
	{col:{header:'清单类型', width:100, sortable:true, hidden:true}, field:{name:'fyj_occupy_list__fyj_list_type',type:'string'}},
	{col:{header:'单据类型', width:109, sortable:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datafyj_occ_order_type
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Datafyj_occ_order_type[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datafyj_occ_order_type.length; i++) {
				if (Datafyj_occ_order_type[i][0] == value)
					return Datafyj_occ_order_type[i][1];
			}
		}}, field:{name:'fyj_occupy_list__fyj_order_type',type:'string'}},
	{col:{header:'单号', width:209, sortable:true}, field:{name:'fyj_occupy_list__fyj_src_code',type:'string'}},
	{col:{header:'交易方', width:100, sortable:true}, field:{name:'fyj_occupy_list__fyj_trader_name',type:'string'}},
	{col:{header:'仓库', width:100, sortable:true}, field:{name:'fyj_occupy_list__fyj_house_name',type:'string'}},
	{col:{header:'数量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_occupy_list__fyj_num',type:'float'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_occupy_list__fyj_occupy_list_id',type:'string'}},
	{col:{header:'仓库id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_occupy_list__fyj_house_id',type:'string'}},
	{col:{header:'货品id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_occupy_list__fyj_product_id',type:'string'}},
	{col:{header:'交易方id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_occupy_list__fyj_trader_id',type:'string'}},
	{col:{header:'单据id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_occupy_list__fyj_src_id',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'fyj_occupy_list'
	};
	
	
	
		
	return new Jxstar.GridNode(config);
}