Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var Dataproduce_status = Jxstar.findComboData('produce_status');

	var cols = [
	{col:{header:'京东订单号', width:132, sortable:true}, field:{name:'jd_order__jd_order_no',type:'string'}},
	{col:{header:'代理商订单号', width:160, sortable:true}, field:{name:'jd_order__agent_order_no',type:'string'}},
	{col:{header:'商品编码', width:165, sortable:true}, field:{name:'jd_order__ware_no',type:'string'}},
	{col:{header:'数量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'jd_order__quantity',type:'float'}},
	{col:{header:'订单总金额(分)', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'jd_order__total_price',type:'float'}},
	{col:{header:'支付时间', width:100, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'jd_order__pay_time',type:'date'}},
	{col:{header:'生产状态', width:100, sortable:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Dataproduce_status
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Dataproduce_status[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Dataproduce_status.length; i++) {
				if (Dataproduce_status[i][0] == value)
					return Dataproduce_status[i][1];
			}
		}}, field:{name:'jd_order__produce_status',type:'string'}},
	{col:{header:'充值账号', width:100, sortable:true}, field:{name:'jd_order__produce_account',type:'string'}},
	{col:{header:'id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'jd_order__id',type:'string'}},
	{col:{header:'商家ID', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'jd_order__vendor_id',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'jd_order'
	};
	
	
	
		
	return new Jxstar.GridNode(config);
}