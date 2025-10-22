Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};
	
	
	
	config.param = {
		items: items,
		funid: 'bos_res_server'
	};

	
	
	
	return new Jxstar.FormNode(config);
}